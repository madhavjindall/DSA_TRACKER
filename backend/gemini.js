import https from 'https';

/**
 * Sends a generation request to the Gemini API.
 * Uses the specified model (default: gemini-2.5-flash).
 * Handles structured JSON outputs if a schema is provided.
 */
export function callGemini({ prompt, systemInstruction, schema, apiKey, model = 'gemini-2.5-flash' }) {
  return new Promise((resolve, reject) => {
    if (!apiKey) {
      reject(new Error("Gemini API key is not configured. Please check your .env file or configuration."));
      return;
    }

    const payload = {
      contents: [
        {
          parts: [
            { text: prompt }
          ]
        }
      ]
    };

    if (systemInstruction) {
      payload.systemInstruction = {
        parts: [
          { text: systemInstruction }
        ]
      };
    }

    if (schema) {
      payload.generationConfig = {
        responseMimeType: "application/json",
        responseSchema: schema
      };
    }

    const postData = JSON.stringify(payload);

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
            const text = data.candidates[0].content.parts[0].text;
            console.log("=== RAW GEMINI RESPONSE TEXT ===");
            console.log(text);
            console.log("================================");
            if (schema) {
              resolve(JSON.parse(text));
            } else {
              resolve(text);
            }
          } else {
            reject(new Error("Invalid response structure from Gemini API. Check API keys and permissions."));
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
