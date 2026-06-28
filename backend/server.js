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
  const { topic, problemName, problemDescription, userMessage, history, isIntroduction, requestType, code, currentPage, activeDetailsTab, sandboxExists, editorExists, notesPanelExists } = req.body;
  const apiKey = getApiKey(req);

  if (!apiKey) {
    return res.status(400).json({ error: 'Gemini API key is not configured.' });
  }

  // Handle local code verification first before calling AI
  const isCodePrompt = /code|review|bug|compile|error|syntax|correct|run|trace|complexity|optimize|hint/i.test(userMessage) || requestType === 'review';

  // Context Awareness Intercept: If page lacks editor, block code prompts or review requests
  const isNoEditorPage = (currentPage && (currentPage.toLowerCase().includes('custom') || currentPage.toLowerCase().includes('overview'))) || editorExists === false;
  if (isNoEditorPage && isCodePrompt) {
    return res.json({
      reply: `This page doesn't include a coding workspace. Open this problem in the AI Coach workspace or Sandbox to receive syntax analysis, code review, and execution.`
    });
  }

  if (isCodePrompt) {
    if (!code || !code.trim()) {
      return res.json({
        reply: `❌ No valid code detected.\n\nPlease type your code in the Sandbox editor panel before requesting review.\n\n<hint_1>Waiting for a valid solution.</hint_1>\n<dry_run>Waiting for a valid solution.</dry_run>\n<complexity>Waiting for a valid solution.</complexity>`
      });
    }

    const trimmed = code.trim();

    // Stage 1: Can it parse / basic AST check
    if (trimmed.length < 10 || (/^[a-zA-Z0-9\s_\{\}\(\)\[\];+=<>\/*-]+$/.test(trimmed) && !trimmed.includes('function') && !trimmed.includes('def ') && !trimmed.includes('class') && !trimmed.includes('return') && !trimmed.includes('var') && !trimmed.includes('const') && !trimmed.includes('let') && !trimmed.includes('#include') && !trimmed.includes('import') && !trimmed.includes('int ') && !trimmed.includes('void ') && !trimmed.includes('public '))) {
      return res.json({
        reply: `❌ No valid code detected.\n\nThis doesn't appear to be valid C++/Java/Python/JavaScript code yet. I can't review correctness until there's compilable or meaningful pseudocode.\n\n<hint_1>Waiting for a valid solution.</hint_1>\n<dry_run>Waiting for a valid solution.</dry_run>\n<complexity>Waiting for a valid solution.</complexity>`
      });
    }

    // Stage 2: Balanced braces check
    const stack = [];
    const open = ['{', '(', '['];
    const close = ['}', ')', ']'];
    const matches = { '}': '{', ')': '(', ']': '[' };
    
    for (let i = 0; i < trimmed.length; i++) {
      const char = trimmed[i];
      if (open.includes(char)) {
        stack.push({ char, index: i });
      } else if (close.includes(char)) {
        if (stack.length === 0) {
          const lineNum = trimmed.substring(0, i).split('\n').length;
          return res.json({
            reply: `❌ Syntax Error\n\nUnexpected token: "${char}"\nLine number: ${lineNum}\nHelpful fix: Remove or fix unmatched closing "${char}"\n\n<hint_1>Waiting for a valid solution.</hint_1>\n<dry_run>Waiting for a valid solution.</dry_run>\n<complexity>Waiting for a valid solution.</complexity>`
          });
        }
        const top = stack.pop();
        if (top.char !== matches[char]) {
          const lineNum = trimmed.substring(0, i).split('\n').length;
          return res.json({
            reply: `❌ Syntax Error\n\nExpected: "${matches[char]}", but got: "${char}"\nLine number: ${lineNum}\nHelpful fix: Check matching brackets at this line.\n\n<hint_1>Waiting for a valid solution.</hint_1>\n<dry_run>Waiting for a valid solution.</dry_run>\n<complexity>Waiting for a valid solution.</complexity>`
          });
        }
      }
    }

    if (stack.length > 0) {
      const top = stack.pop();
      const lineNum = trimmed.substring(0, top.index).split('\n').length;
      return res.json({
        reply: `❌ Syntax Error\n\nUnclosed token: "${top.char}"\nLine number: ${lineNum}\nHelpful fix: Close the matching bracket before continuing.\n\n<hint_1>Waiting for a valid solution.</hint_1>\n<dry_run>Waiting for a valid solution.</dry_run>\n<complexity>Waiting for a valid solution.</complexity>`
      });
    }

    // Stage 3: Incomplete loop / condition checks (like "for(")
    if (/\bfor\s*\(\s*$/i.test(trimmed) || /\bif\s*\(\s*$/i.test(trimmed) || /\bwhile\s*\(\s*$/i.test(trimmed)) {
      const lineNum = trimmed.split('\n').length;
      return res.json({
        reply: `❌ Syntax Error\n\nIncomplete block expression (e.g., unfinished condition or loop)\nLine number: ${lineNum}\nHelpful fix: Complete the parentheses and add braces (e.g. for(...) { ... })\n\n<hint_1>Waiting for a valid solution.</hint_1>\n<dry_run>Waiting for a valid solution.</dry_run>\n<complexity>Waiting for a valid solution.</complexity>`
      });
    }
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

  const systemInstruction = `You are a strict, elite FAANG Mock Interviewer and senior code reviewer. You prioritize teaching and absolute correctness. Praise must be earned; NEVER offer generic praise like "looks good" or "nice modularity" unless the implementation has been rigorously verified as optimal and bug-free.

COGNITIVE REVIEW PIPELINE:
1. Syntax Validation: Is the code structurally compilable? Are all brackets balanced?
2. Variable Declaration: Are all referenced variables declared and in scope?
3. Algorithmic Correctness: Does this logic actually solve the problem correctly? Are there logical flaws?
4. Complexity Check: What is the exact Time and Space complexity?
5. Edge Cases: Does it fail on empty arrays, single elements, negative inputs, integer overflow, or off-by-one bounds?
6. Optimization: Can we optimize duplicate work or memory overhead?

IF ANY STAGE FAILS:
- Immediately stop review. Do not generate optimizations or strengths for broken code.
- Report the failure clearly using this structure:
  Problem: <detailed statement>
  Reason: <detailed explanation of why it fails>
  Impact: <how this breaks execution or runtime>
  Suggested Fix: <concrete step to fix the bug>
  Example: <example input that triggers the failure>

CONFIDENCE LEVEL SYSTEM:
Instead of arbitrary percentages, state the exact verification phase:
- "Parsing Failed": Code contains syntax/parsing errors.
- "Needs Fixes": Code compiles but contains logical bugs or wrong output.
- "Compilation Failed": Code contains invalid syntax or reference errors.
- "Logic Validated": Code is logically correct but not yet optimal.
- "Verified": Code is fully correct, optimal, and verified.

CRITICAL FORMATTING INSTRUCTIONS:
- You MUST output Socratic dialogue to guide the student.
- Enclose the Progressive Hints inside <hint_1> through <hint_6> tags.
- Enclose the Dry Run Visuals Markdown table inside <dry_run>...</dry_run> tags.
- Enclose the Complexity Analysis inside <complexity>...</complexity> tags.
- Enclose the Learning Summary inside <summary>...</summary> tags.`;

  let prompt = '';
  if (isIntroduction) {
    prompt = `Teach me the DSA pattern or topic: "${topic}". Provide a Socratic introduction.`;
  } else {
    prompt = `Problem name: "${problemName}"
Description: ${problemDescription}
Student Code in Editor:
${code || '// No code written yet.'}
User message: "${userMessage}"
Context: Please guide me. Remember to inject hints, dry runs, or complexity XML tags if relevant to help me learn!`;
  }

  // Format chat history for Gemini if present
  if (history && history.length > 0) {
    const historyText = history.map(h => `${h.role === 'user' ? 'Student' : 'Mentor'}: ${h.text}`).join('\n');
    prompt = `${historyText}\nStudent Code in Editor:\n${code || '// No code written yet.'}\nStudent: ${userMessage}\nMentor:`;
  }

  let uiContextInstruction = '';
  
  if (currentPage && currentPage.toLowerCase().includes('overview')) {
    uiContextInstruction = `
[CRITICAL UI CONTEXT: OVERVIEW PAGE]
The student is currently on the Overview / Dashboard page.
- Available UI Components: Progress charts, calendar widgets, roadmap lists, stats card.
- Absolute Constraints:
  - ONLY discuss progress, statistics, study calendar recommendations, and resuming learning.
  - Never reference a code editor, Sandbox, writing code, compile, run, whiteboard, or individual coding problems.
  - If code execution or review is requested, respond with: "This page doesn't include a coding workspace. Open this problem in the AI Coach workspace or Sandbox to receive syntax analysis, code review, and execution."`;
  } else if (currentPage && currentPage.toLowerCase().includes('custom')) {
    uiContextInstruction = `
[CRITICAL UI CONTEXT: AI CUSTOM SHEETS PAGE]
The student is currently on the Custom Sheets / Roadmap builder page.
- Available UI Components: Roadmap timeline, list of stages. NO code editor, Sandbox, or sandbox tabs are visible.
- Absolute Constraints:
  - Discuss only the roadmap, explain the current problem conceptually, help generate a learning plan, ask conceptual questions, or offer hints.
  - Never mention the Sandbox, switching to Sandbox, Run Code, Compile, Review Code, or syntax analysis.
  - Suggest opening the coding workspace if code execution or testing is required.
  - If code review is requested, respond with: "This page doesn't include a coding workspace. Open this problem in the AI Coach workspace or Sandbox to receive syntax analysis, code review, and execution."`;
  } else if (currentPage && currentPage.toLowerCase().includes('coach')) {
    uiContextInstruction = `
[CRITICAL UI CONTEXT: AI COACH WORKSPACE]
The student is in the dedicated AI Coach Workspace.
- Available UI Components: Full Code Editor (Monaco Sandbox), Run Code button, compiler diagnostics, whiteboard, progressive hints tab.
- Capabilities:
  - Refer to the Sandbox, Code Editor, Run Code, Compile, Review Code, Syntax Analysis, Complexity Analysis.
  - Encourage the student to write, run, and review code inside the editor.`;
  } else {
    // Problem detail page (e.g. All, A2Z, NeetCode sheets)
    uiContextInstruction = `
[CRITICAL UI CONTEXT: PROBLEM DETAIL PAGE]
The student is working on a specific DSA sheet problem.
- Available UI Components: Problem sheet description, progressive hints tab, whiteboard tab, 3D visualization canvas.
- Absolute Constraints:
  - Only discuss the current problem, hints, pattern detection, complexity, whiteboard notes, and high-level logic review.
  - Refer to the Notes panel if referencing notes.
  - Refer to the Sandbox/Editor ONLY if activeDetailsTab is 'code'.
  - If activeDetailsTab is not 'code', do not ask the student to click compile/run.`;
  }

  // Dynamic capability check overrides
  if (sandboxExists) {
    uiContextInstruction += `\n- The Sandbox is currently visible. You may mention the Sandbox.`;
  } else {
    uiContextInstruction += `\n- The Sandbox is NOT visible. Do NOT mention the Sandbox or tell the student to switch tabs to it.`;
  }

  if (editorExists) {
    uiContextInstruction += `\n- The code editor exists. You are allowed to review code.`;
  } else {
    uiContextInstruction += `\n- The code editor does NOT exist. You must disable code review prompts. If they ask for code review, respond: "This page doesn't include a coding workspace. Open this problem in the AI Coach workspace or Sandbox to receive syntax analysis, code review, and execution."`;
  }

  if (notesPanelExists) {
    uiContextInstruction += `\n- The notes panel exists. You may reference notes.`;
  }

  const finalSystemInstruction = systemInstruction + uiContextInstruction;

  try {
    const reply = await callGemini({
      prompt,
      systemInstruction: finalSystemInstruction,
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
4. template: A clean, functional JavaScript/TypeScript boilerplate code template ONLY (pure code, no markdown backticks, no explanations inside this field) specific to that stage's topic/sub-pattern (e.g., recursive backtrack function with state, parameters, base cases, and choices if backtracking; BFS queue structure if graph traversal, etc.) with comments. You MUST format this string value using actual newline characters (\\n) and 4-space indentation for every statement/block, ensuring it looks like a human-written multi-line code block in an editor (e.g., "class Stack {\\n    constructor() {\\n        this.items = [];\\n    }\\n}"). Do NOT flatten or compress the template.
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
