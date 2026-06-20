const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

// Configuration files
const CONFIG_FILE = path.join(__dirname, 'config.json');
const ENV_FILE = path.join(__dirname, '.env');

// Default config
let config = {
  LEETCODE_SESSION: '',
  LEETCODE_CSRFTOKEN: '',
  PORT: 8787,
  GEMINI_API_KEY: '',
  GEMINI_MODEL: 'gemini-1.5-flash'
};

// 1. Load config from config.json or .env
function loadConfig() {
  // Load config.json if exists
  if (fs.existsSync(CONFIG_FILE)) {
    try {
      const data = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
      config = { ...config, ...data };
      console.log('Loaded credentials from config.json');
    } catch (e) {
      console.error('Error parsing config.json:', e.message);
    }
  }

  // Load .env if exists (simple env parser)
  if (fs.existsSync(ENV_FILE)) {
    try {
      const lines = fs.readFileSync(ENV_FILE, 'utf8').split('\n');
      lines.forEach(line => {
        const match = line.match(/^\s*([\w.\-]+)\s*=\s*(.*)?\s*$/);
        if (match) {
          const key = match[1].trim();
          let value = (match[2] || '').trim();
          // Remove quotes if present
          if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
          if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);

          if (key === 'LEETCODE_SESSION') config.LEETCODE_SESSION = value;
          if (key === 'LEETCODE_CSRFTOKEN' || key === 'LEETCODE_CSRF') config.LEETCODE_CSRFTOKEN = value;
          if (key === 'PORT') config.PORT = parseInt(value, 10) || config.PORT;
          if (key === 'GEMINI_API_KEY') config.GEMINI_API_KEY = value;
          if (key === 'GEMINI_MODEL') config.GEMINI_MODEL = value;
        }
      });
      console.log('Loaded credentials from .env');
    } catch (e) {
      console.error('Error parsing .env:', e.message);
    }
  }
}

// Initial load
loadConfig();

// Helper to respond with JSON
function sendJSON(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-requested-with'
  });
  res.end(JSON.stringify(data));
}

// Fetch solved questions from LeetCode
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
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => {
        if (res.statusCode !== 200) {
          reject(new Error(`LeetCode API returned status code ${res.statusCode}. Please verify your LEETCODE_SESSION cookie.`));
          return;
        }
        try {
          const data = JSON.parse(body);
          resolve(data);
        } catch (e) {
          reject(new Error('Failed to parse LeetCode API response. The session cookie might be invalid.'));
        }
      });
    });

    req.on('error', (e) => {
      reject(new Error(`Network error: ${e.message}`));
    });

    req.end();
  });
}

// Fetch roadmap from Gemini API using Google Search grounding and JSON schema response
function generateRoadmapOnServer(prompt, model, apiKey) {
  return new Promise((resolve, reject) => {
    const userPrompt = `You are a world-class Data Structures and Algorithms (DSA) coach.
The user wants a customized, professional DSA topic sheet / roadmap for: "${prompt}".

Your goal is to research the topic thoroughly, identify the main algorithmic techniques or subtopics (patterns) that a programmer must master to become proficient in "${prompt}", and organize them into exactly 3 progressive difficulty stages.

For each of the 3 stages:
1. Stage Title: Identify a specific core pattern or algorithmic subtopic (e.g., "Stage 1: Basic BFS Traversals and Cycles", "Stage 2: Single-Source Shortest Paths (Dijkstra)", "Stage 3: Multi-Source BFS and Advanced Grid Problems").
2. Difficulty Progression: Set a difficulty range (e.g. "Easy to Medium", "Medium", "Medium to Hard").
3. Code Template: Provide a clean, robust JavaScript boilerplate/code snippet illustrating the standard template for this algorithmic pattern. Write production-ready JS code with high-quality inline comments explaining the state variables and transitions.
4. Problem Selection (Crucial): Suggest 4 to 6 of the most standard, high-frequency, classic practice problems for this specific pattern from LeetCode or GeeksforGeeks.
   - Do NOT suggest random, low-quality, or obscure problems. Choose classic, must-do interview questions (e.g., "Number of Islands", "Word Ladder", "Network Delay Time").
   - You MUST use Google Search grounding to find and confirm:
     a) The exact LeetCode or GeeksforGeeks problem name.
     b) The correct difficulty level (Easy, Medium, Hard).
     c) The absolute, verified problem URL (e.g. "https://leetcode.com/problems/number-of-islands/" or "https://www.geeksforgeeks.org/problems/find-the-number-of-islands/").
     d) The correct platform string ("lc" for LeetCode, "gfg" for GeeksforGeeks).
   - Verify every URL exists and resolves to the correct problem.

You must output a single JSON object matching this schema:
{
  "name": "A professional, catchy, short title for the overall roadmap sheet (e.g., 'Graph Algorithms Masterclass')",
  "sections": [
    {
      "title": "Stage Title",
      "difficulty": "Stage Difficulty",
      "template": "JavaScript template code",
      "problems": [
        {
          "name": "Problem Name",
          "diff": "Easy",
          "url": "https://leetcode.com/problems/problem-slug/",
          "platform": "lc"
        }
      ]
    }
  ]
}`;

    const postData = JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: userPrompt
            }
          ]
        }
      ],
      tools: [
        {
          googleSearchRetrieval: {}
        }
      ],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            name: {
              type: "STRING",
              description: "Short catchy title for the sheet, matching the prompt topic"
            },
            sections: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  title: { type: "STRING" },
                  difficulty: { type: "STRING" },
                  template: { type: "STRING" },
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
                required: ["title", "difficulty", "template", "problems"]
              }
            }
          },
          required: ["name", "sections"]
        }
      }
    });

    const options = {
      hostname: 'generativelanguage.googleapis.com',
      path: `/v1beta/models/${model}:generateContent?key=${apiKey}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', chunk => { body += chunk; });
      res.on('end', () => {
        if (res.statusCode !== 200) {
          reject(new Error(`Gemini API returned status code ${res.statusCode}: ${body}`));
          return;
        }
        try {
          const data = JSON.parse(body);
          if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0].text) {
            const parsedResult = JSON.parse(data.candidates[0].content.parts[0].text);
            resolve(parsedResult);
          } else {
            reject(new Error("Invalid response structure from Gemini API. Check safety blocks or settings."));
          }
        } catch (e) {
          reject(new Error(`Failed to parse Gemini response: ${e.message}`));
        }
      });
    });

    req.on('error', err => {
      reject(err);
    });

    req.write(postData);
    req.end();
  });
}

// Create HTTP Server
const server = http.createServer(async (req, res) => {
  // Always reload config on incoming request in case user changed it in background
  loadConfig();

  // CORS preflight options
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-requested-with',
      'Access-Control-Max-Age': '86400'
    });
    res.end();
    return;
  }

  // Handle POST /configure (sets credentials remotely from dashboard UI)
  if (req.url === '/configure' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        
        // Update config values if provided
        if (data.LEETCODE_SESSION !== undefined) config.LEETCODE_SESSION = data.LEETCODE_SESSION.trim();
        if (data.LEETCODE_CSRFTOKEN !== undefined) config.LEETCODE_CSRFTOKEN = data.LEETCODE_CSRFTOKEN.trim();
        if (data.GEMINI_API_KEY !== undefined) config.GEMINI_API_KEY = data.GEMINI_API_KEY.trim();
        if (data.GEMINI_MODEL !== undefined) config.GEMINI_MODEL = data.GEMINI_MODEL.trim();
        
        // Write to config.json
        fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), 'utf8');
        console.log('Saved updated config.json from dashboard POST request');
        sendJSON(res, 200, { success: true, message: 'Configuration updated successfully.' });
      } catch (e) {
        sendJSON(res, 400, { error: 'Invalid JSON body: ' + e.message });
      }
    });
    return;
  }

  // Handle POST /ai
  if (req.url === '/ai' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', async () => {
      try {
        const data = JSON.parse(body);
        const prompt = (data.prompt || '').trim();
        const model = (data.model || config.GEMINI_MODEL || 'gemini-1.5-flash').trim();
        const apiKey = (data.apiKey || config.GEMINI_API_KEY || '').trim();

        if (!prompt) {
          sendJSON(res, 400, { error: 'Prompt is required.' });
          return;
        }
        if (!apiKey) {
          sendJSON(res, 400, { error: 'Gemini API key is not configured on the server, and no browser-level key was provided.' });
          return;
        }

        console.log(`Processing AI generation request on server using model ${model}...`);
        const roadmap = await generateRoadmapOnServer(prompt, model, apiKey);
        sendJSON(res, 200, roadmap);
      } catch (e) {
        console.error('AI roadmap generation failed on server:', e.message);
        sendJSON(res, 500, { error: e.message });
      }
    });
    return;
  }

  // Handle GET /sync
  if (req.url === '/sync' && req.method === 'GET') {
    if (!config.LEETCODE_SESSION) {
      console.warn('Sync requested but LEETCODE_SESSION cookie is missing.');
      sendJSON(res, 400, {
        error: 'LeetCode credentials missing. Please set LEETCODE_SESSION in config.json or .env file.'
      });
      return;
    }

    console.log('Initiating sync request to LeetCode...');
    try {
      const data = await fetchLeetCodeSolved(config.LEETCODE_SESSION, config.LEETCODE_CSRFTOKEN);

      if (data && Array.isArray(data.stat_status_pairs)) {
        const solvedProblems = data.stat_status_pairs
          .filter(pair => pair && pair.status === 'ac')
          .map(pair => ({
            frontendId: pair.stat && pair.stat.frontend_question_id,
            slug: pair.stat && pair.stat.question__title_slug,
            title: pair.stat && pair.stat.question__title
          }));

        console.log(`Successfully synced ${solvedProblems.length} solved problems.`);
        sendJSON(res, 200, { solved: solvedProblems });
      } else {
        console.warn('API response did not contain expected data fields. User might not be logged in.');
        sendJSON(res, 401, {
          error: 'Your LEETCODE_SESSION cookie might be expired or invalid. Please update it.'
        });
      }
    } catch (err) {
      console.error('Error during LeetCode sync:', err.message);
      sendJSON(res, 500, { error: err.message });
    }
    return;
  }

  // Fallback for other routes
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found. Hit /sync endpoint to sync progress.');
});

// Start Server
const port = config.PORT || 8787;
server.listen(port, '127.0.0.1', () => {
  console.log(`==================================================`);
  console.log(`  LeetCode DSA Sync Server is running locally!`);
  console.log(`  Endpoint: http://127.0.0.1:${port}/sync`);
  console.log(`==================================================`);
  console.log(`Press Ctrl+C to stop.`);
});
