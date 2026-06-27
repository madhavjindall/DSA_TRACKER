import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';
import { callGemini } from './gemini.js';

// Setup file paths for configuration
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CONFIG_FILE = path.resolve(__dirname, '../config.json');

// Initialize environment variables
dotenv.config({ path: path.resolve(__dirname, '.env') });

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Supabase Client if configured
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
let supabase = null;
if (supabaseUrl && supabaseAnonKey && !supabaseUrl.includes('YOUR_SUPABASE_URL')) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
  console.log('Supabase client initialized successfully.');
} else {
  console.warn('Supabase not configured or placeholders used. Supabase storage will be disabled.');
}

// Memory configuration store (fallback/credentials override)
let config = {
  LEETCODE_SESSION: '',
  LEETCODE_CSRFTOKEN: '',
  PORT: 8787,
  GEMINI_API_KEY: process.env.GEMINI_API_KEY || ''
};

// Load configurations from config.json if available
if (fs.existsSync(CONFIG_FILE)) {
  try {
    const data = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    config = { ...config, ...data };
    console.log('Loaded credentials from config.json');
  } catch (e) {
    console.error('Error parsing config.json:', e.message);
  }
}

// Helper to retrieve Gemini API Key
function getApiKey(req) {
  const headerKey = req.headers['x-gemini-key'];
  if (headerKey && headerKey !== 'undefined') return headerKey;
  return config.GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';
}

// Authentication Middleware: verifying user JWT from Supabase Auth
async function authenticateUser(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    req.user = null;
    return next();
  }
  const token = authHeader.split(' ')[1];
  if (!supabase) {
    req.user = null;
    return next();
  }
  try {
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) {
      req.user = null;
    } else {
      req.user = user;
    }
  } catch (err) {
    req.user = null;
  }
  next();
}

app.use(authenticateUser);

// Setup LeetCode sync helper
function fetchLeetCodeSolved(sessionCookie, csrfToken) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'leetcode.com',
      path: '/api/problems/all/',
      method: 'GET',
      headers: {
        'Cookie': `LEETCODE_SESSION=${sessionCookie}; csrftoken=${csrfToken}`,
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://leetcode.com/',
        'x-csrftoken': csrfToken
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', chunk => { body += chunk; });
      res.on('end', () => {
        if (res.statusCode !== 200) {
          reject(new Error(`LeetCode API returned status code ${res.statusCode}. Check cookie details.`));
          return;
        }
        try {
          const data = JSON.parse(body);
          resolve(data);
        } catch (e) {
          reject(new Error('Failed to parse LeetCode API response.'));
        }
      });
    });

    req.on('error', err => {
      reject(new Error(`Network error: ${err.message}`));
    });

    req.end();
  });
}

const handleSync = async (req, res) => {
  const session = req.query.session || config.LEETCODE_SESSION;
  const csrf = req.query.csrf || config.LEETCODE_CSRFTOKEN;

  if (!session) {
    return res.status(400).json({ error: 'LeetCode credentials missing. Set LEETCODE_SESSION in config.json or backend config.' });
  }

  try {
    const data = await fetchLeetCodeSolved(session, csrf);
    if (data && Array.isArray(data.stat_status_pairs)) {
      const solvedProblems = data.stat_status_pairs
        .filter(pair => pair && pair.status === 'ac')
        .map(pair => ({
          frontendId: pair.stat && pair.stat.frontend_question_id,
          slug: pair.stat && pair.stat.question__title_slug,
          title: pair.stat && pair.stat.question__title
        }));
      res.json({ solved: solvedProblems });
    } else {
      res.status(401).json({ error: 'LeetCode session details might be invalid.' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

app.get('/api/sync', handleSync);
app.get('/sync', handleSync);

const handleConfigure = (req, res) => {
  const { LEETCODE_SESSION, LEETCODE_CSRFTOKEN, GEMINI_API_KEY } = req.body;
  if (LEETCODE_SESSION !== undefined) config.LEETCODE_SESSION = LEETCODE_SESSION.trim();
  if (LEETCODE_CSRFTOKEN !== undefined) config.LEETCODE_CSRFTOKEN = LEETCODE_CSRFTOKEN.trim();
  if (GEMINI_API_KEY !== undefined) config.GEMINI_API_KEY = GEMINI_API_KEY.trim();

  try {
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), 'utf8');
    res.json({ success: true, message: 'Configuration saved successfully.' });
  } catch (e) {
    res.status(550).json({ error: 'Failed to write config.json' });
  }
};

app.post('/api/configure', handleConfigure);
app.post('/configure', handleConfigure);

// ─── PHASE 3: AI TEACHING SYSTEM ───
app.post('/api/teach', async (req, res) => {
  const { topic, problemName, problemDescription, userMessage, history, isIntroduction, requestType, code } = req.body;
  const apiKey = getApiKey(req);

  if (!apiKey) {
    return res.status(400).json({ error: 'Gemini API key is not configured.' });
  }

  // Handle Code Review requests specifically (structured output)
  if (requestType === 'review') {
    const prompt = `Review this student code for problem "${problemName}".
Description: ${problemDescription}
Code:
${code}

Output a single JSON object analyzing their implementation. Don't write the full optimized code in the feedback, guide them on how to write it.`;

    const schema = {
      type: "OBJECT",
      properties: {
        wellDone: { type: "STRING" },
        mistakes: { type: "STRING" },
        alternatives: { type: "STRING" },
        nextProblem: { type: "STRING" }
      },
      required: ["wellDone", "mistakes", "alternatives", "nextProblem"]
    };

    try {
      const review = await callGemini({
        prompt,
        schema,
        apiKey,
        model: req.body.model || 'gemini-2.5-flash'
      });
      return res.json(review);
    } catch (err) {
      console.error('Code review failed:', err);
      return res.status(500).json({ error: err.message });
    }
  }

  const systemInstruction = `You are a world-class DSA mentor. Do NOT act like a simple chatbot. Do NOT write full solution code immediately. Your goal is to guide students step-by-step using hints, leading questions, and logical breakdown.
Always match the language of instruction and follow standard DSA structures.

If the student requests to teach/overview a topic or pattern initially (e.g. backtracking, subsets) or if isIntroduction is true, you MUST structure your response exactly with these 7 sections:
1. Topic Overview: A high-level intuitive explanation.
2. Pattern Breakdown: Why this pattern works and the mathematics/logic.
3. Recognition Keywords: Common words in problem descriptions indicating this pattern.
4. Generic Template: A clean template code block (with comments, preferably JavaScript/TypeScript) representing the base algorithm.
5. Common Mistakes: Pitfalls students commonly make (e.g., indexing, boundary errors, wrong bases).
6. Problem Progression: The recommended sequence of standard problems to master (from easiest to hardest, with brief explainers).
7. Revision Advice: How and when to review this pattern (spaced repetition instructions).

If the student is working on a specific problem and asking questions, act as a guide:
- Review their inputs/queries.
- Help them identify constraints and edge cases.
- Point out errors or offer leading tips.
- Do NOT provide full code solutions unless explicitly requested after multiple attempts. Keep responses concise.`;

  let prompt = '';
  if (isIntroduction) {
    prompt = `Teach me the DSA pattern / topic: "${topic}". Provide the structured 7-section learning mentor overview.`;
  } else {
    prompt = `Problem name: "${problemName}"
Description: ${problemDescription}
User message: "${userMessage}"
Context: Please guide me through this query.`;
  }

  // Format chat history for Gemini if present
  if (history && history.length > 0) {
    const historyText = history.map(h => `${h.role === 'user' ? 'Student' : 'Mentor'}: ${h.text}`).join('\n');
    prompt = `${historyText}\nStudent: ${userMessage}\nMentor:`;
  }

  try {
    const reply = await callGemini({
      prompt,
      systemInstruction,
      apiKey,
      model: req.body.model || 'gemini-2.5-flash'
    });
    res.json({ reply });
  } catch (err) {
    console.error('Teaching failed:', err);
    res.status(500).json({ error: err.message });
  }
});

// ─── PHASE 5: DYNAMIC NEETCODE-STYLE ROADMAP GENERATION ───
app.post('/api/generate-roadmap', async (req, res) => {
  const { topic } = req.body;
  const apiKey = getApiKey(req);

  if (!apiKey) {
    return res.status(400).json({ error: 'Gemini API key is not configured.' });
  }

  const prompt = `Generate a customized, progressive NeetCode-style roadmap tree of 5-7 sequential learning nodes for the topic "${topic}".
Center the concept node at coordinates (x: 250, y: 40) with parent null.
Make subsequent nodes connect in a logical parent-child dependency tree, laying them out progressively lower (e.g., increasing y coordinate by 100-110 for each layer, and varying x coordinates from 100 to 400 to form a tree structure).
Each node must represent a key problem or concept slug.
Verify coordinates are valid integers. Make the roadmap flow progressive from easy concept to advanced nodes.`;

  const schema = {
    type: "OBJECT",
    properties: {
      name: { type: "STRING" },
      nodes: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            id: { type: "STRING" },
            name: { type: "STRING" },
            parent: { type: "STRING" },
            x: { type: "INTEGER" },
            y: { type: "INTEGER" },
            probId: { type: "STRING" },
            isConcept: { type: "BOOLEAN" },
            overview: { type: "STRING" },
            template: { type: "STRING" },
            mistakes: { type: "ARRAY", items: { type: "STRING" } },
            problems: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  name: { type: "STRING" },
                  diff: { type: "STRING", enum: ["Easy", "Medium", "Hard"] },
                  url: { type: "STRING" },
                  platform: { type: "STRING", enum: ["lc", "gfg"] }
                },
                required: ["name", "diff", "url", "platform"]
              }
            }
          },
          required: ["id", "name", "x", "y", "overview", "template", "mistakes", "problems"]
        }
      }
    },
    required: ["name", "nodes"]
  };

  try {
    const roadmap = await callGemini({
      prompt,
      schema,
      apiKey,
      model: req.body.model || 'gemini-2.5-flash'
    });
    res.json(roadmap);
  } catch (err) {
    console.error('Roadmap generation failed:', err);
    res.status(500).json({ error: err.message });
  }
});

// ─── PHASE 4: AI CUSTOM STUDY SHEET GENERATION ───
app.post('/api/generate-sheet', async (req, res) => {
  const { goal, weakTopics, timeAvailable, difficulty } = req.body;
  const apiKey = getApiKey(req);

  if (!apiKey) {
    return res.status(400).json({ error: 'Gemini API key is not configured.' });
  }

  const prompt = `Generate a customized progressive DSA learning sheet / roadmap based on:
Goal: ${goal}
Weak Topics: ${weakTopics ? weakTopics.join(', ') : 'none'}
Time Available: ${timeAvailable || '30 Days'}
Difficulty Preference: ${difficulty || 'Mixed'}

Organize the learning path into exactly 3 progressive difficulty stages (sections).
For each stage, provide:
1. title: Stage title (e.g., "Stage 1: Basics & Recursion", "Stage 2: Medium Algorithms", "Stage 3: Advanced Optimization")
2. difficulty: Easy, Medium, or Hard
3. explanation: A clear and concise explanation of what is going on and the concept behind this stage's template.
4. template: A clean, functional JavaScript/TypeScript boilerplate code template ONLY (pure code, no markdown backticks, no explanations inside this field) specific to that stage's topic/sub-pattern (e.g., recursive backtrack function with state, parameters, base cases, and choices if backtracking; BFS queue structure if graph traversal, etc.) with comments.
5. problems: A list of 2-4 standard DSA problem names appropriate for that stage, each with name and diff (Easy, Medium, Hard).`;

  const schema = {
    type: "OBJECT",
    properties: {
      name: { type: "STRING" },
      description: { type: "STRING" },
      goal: { type: "STRING" },
      targetCompany: { type: "STRING" },
      difficulty: { type: "STRING", enum: ["Mixed", "Easy", "Medium", "Hard"] },
      timeframe: { type: "STRING" },
      sections: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            title: { type: "STRING" },
            difficulty: { type: "STRING", enum: ["Easy", "Medium", "Hard"] },
            explanation: { type: "STRING" },
            template: { type: "STRING" },
            problems: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  name: { type: "STRING" },
                  diff: { type: "STRING", enum: ["Easy", "Medium", "Hard"] }
                },
                required: ["name", "diff"]
              }
            }
          },
          required: ["title", "difficulty", "explanation", "template", "problems"]
        }
      }
    },
    required: ["name", "description", "goal", "targetCompany", "difficulty", "timeframe", "sections"]
  };

  try {
    const sheet = await callGemini({
      prompt,
      schema,
      apiKey,
      model: req.body.model || 'gemini-2.5-flash'
    });
    res.json({ sheet });
  } catch (err) {
    console.error('Custom sheet generation failed:', err);
    res.status(500).json({ error: err.message });
  }
});

// ─── PHASE 2: AI METRIC PROGRESS ANALYSIS ───
app.post('/api/analyze-progress', async (req, res) => {
  const { solvedIds, weakTopics } = req.body;
  const apiKey = getApiKey(req);

  if (!apiKey) {
    return res.status(400).json({ error: 'Gemini API key is not configured.' });
  }

  const prompt = `Review this user's DSA metrics:
Solved problem IDs: ${solvedIds ? solvedIds.join(', ') : 'none'}
Weak topics: ${weakTopics ? weakTopics.join(', ') : 'none'}

Analyze their progress, detect patterns of strength/weakness, and generate concise structured feedback, weak areas list, and recommended next problems.`;

  const schema = {
    type: "OBJECT",
    properties: {
      feedback: { type: "STRING" },
      strengths: { type: "ARRAY", items: { type: "STRING" } },
      weaknesses: { type: "ARRAY", items: { type: "STRING" } },
      nextSteps: { type: "ARRAY", items: { type: "STRING" } }
    },
    required: ["feedback", "strengths", "weaknesses", "nextSteps"]
  };

  try {
    const analysis = await callGemini({
      prompt,
      schema,
      apiKey,
      model: req.body.model || 'gemini-2.5-flash'
    });
    res.json(analysis);
  } catch (err) {
    console.error('Progress analysis failed:', err);
    res.status(500).json({ error: err.message });
  }
});

// ─── PHASE 6 & 7: SUPABASE DATABASE SYNC ENDPOINTS ───
app.get('/api/db/load-progress', async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Unauthorized. Log in to sync progress.' });
  }
  if (!supabase) {
    return res.status(503).json({ error: 'Supabase is not configured on the server.' });
  }

  try {
    const { data, error } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', req.user.id)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw error;
    }

    res.json({ progress: data || null });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/db/save-progress', async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Unauthorized. Log in to save progress.' });
  }
  if (!supabase) {
    return res.status(503).json({ error: 'Supabase is not configured on the server.' });
  }

  const { solvedIds, starredIds, needRevisionIds, hardProblems, favorites } = req.body;

  try {
    const { data, error } = await supabase
      .from('user_progress')
      .upsert({
        user_id: req.user.id,
        solved_ids: solvedIds || [],
        starred_ids: starredIds || [],
        need_revision_ids: needRevisionIds || [],
        hard_problems: hardProblems || [],
        favorites: favorites || [],
        updated_at: new Date()
      }, { onConflict: 'user_id' })
      .select();

    if (error) throw error;
    res.json({ success: true, progress: data[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/db/load-sheets', async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Unauthorized. Log in to load custom sheets.' });
  }
  if (!supabase) {
    return res.status(503).json({ error: 'Supabase is not configured on the server.' });
  }

  try {
    const { data, error } = await supabase
      .from('custom_sheets')
      .select('*')
      .eq('user_id', req.user.id);

    if (error) throw error;
    res.json({ sheets: data || [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/db/save-sheet', async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Unauthorized. Log in to save custom sheets.' });
  }
  if (!supabase) {
    return res.status(503).json({ error: 'Supabase is not configured on the server.' });
  }

  const { id, name, description, goal, targetCompany, difficulty, timeframe, problems, isAiGenerated, roadmap } = req.body;

  try {
    const { data, error } = await supabase
      .from('custom_sheets')
      .upsert({
        id: id || `custom_${Date.now()}`,
        user_id: req.user.id,
        name,
        description,
        goal,
        target_company: targetCompany,
        difficulty,
        timeframe,
        problems: problems || [],
        is_ai_generated: isAiGenerated || false,
        roadmap: roadmap || [],
        created_at: new Date()
      })
      .select();

    if (error) throw error;
    res.json({ success: true, sheet: data[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start Server
const PORT = process.env.PORT || config.PORT || 8787;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`==================================================`);
  console.log(`  DSA Tracker Express Backend is running!`);
  console.log(`  Local Endpoint: http://127.0.0.1:${PORT}`);
  console.log(`==================================================`);
});
