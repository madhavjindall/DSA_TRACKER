# DSA Tracker & LeetCode Sync Server

This repository contains the interactive **DSA Boss Sheet** dashboard and a zero-dependency **Local Sync Server** to automatically pull your solved questions from LeetCode without manually inputting cookies on every sync.

---

## Files in this Repository
*   **[dsa-boss-tracker-fixed.html](file:///home/madhavjindal/Desktop/DSA_TRACKER/dsa-boss-tracker-fixed.html)**: The main interactive dashboard to track your DSA progression.
*   **[sync-server.js](file:///home/madhavjindal/Desktop/DSA_TRACKER/sync-server.js)**: A lightweight local Node.js server that fetches solved items securely from LeetCode.
*   **[config.json](file:///home/madhavjindal/Desktop/DSA_TRACKER/config.json)**: Configuration file to store your LeetCode credentials.
*   **[.gitignore](file:///home/madhavjindal/Desktop/DSA_TRACKER/.gitignore)**: Prevents credentials from being committed to Git.

---

## 1. Setup LeetCode Credentials

To fetch your solved problems, you must configure your LeetCode session credentials:

1.  Log in to [LeetCode](https://leetcode.com/) in your web browser.
2.  Open **Developer Tools** (F12) -> **Network** tab.
3.  Refresh the page and select any request to `leetcode.com`.
4.  In the request headers, locate the `Cookie` string and copy the values for:
    *   `LEETCODE_SESSION`
    *   `csrftoken`
5.  Open **[config.json](file:///home/madhavjindal/Desktop/DSA_TRACKER/config.json)** and replace the placeholders:
    ```json
    {
      "LEETCODE_SESSION": "your_actual_session_cookie_string",
      "LEETCODE_CSRFTOKEN": "your_actual_csrf_token_string",
      "PORT": 8787
    }
    ```

> [!WARNING]
> Keep your `LEETCODE_SESSION` private! It grants access to your LeetCode account. **Never commit it to GitHub/Git.**

---

## 2. Running the Sync Server

Start the local sync server with Node.js (requires no additional dependencies):

```bash
node sync-server.js
```

You should see output indicating the server is running:
```text
==================================================
  LeetCode DSA Sync Server is running locally!
  Endpoint: http://127.0.0.1:8787/sync
==================================================
```

---

## 3. How to Use & Deploy

### Option A: Local Usage (Easiest)
1.  Open **[dsa-boss-tracker-fixed.html](file:///home/madhavjindal/Desktop/DSA_TRACKER/dsa-boss-tracker-fixed.html)** in any web browser.
2.  Start the sync server (`node sync-server.js`).
3.  On the dashboard, ensure the **LeetCode sync URL** is set to `http://127.0.0.1:8787/sync`.
4.  Toggle **Auto Sync** or click **Sync LeetCode**. Your solved stats will sync automatically!

### Option B: Deploying the Tracker (e.g., GitHub Pages, Vercel)
You can deploy the interactive HTML file publicly for easy access on any device:
1.  Upload `dsa-boss-tracker-fixed.html` (rename it to `index.html` if hosting directly) to GitHub Pages, Netlify, or Vercel.
2.  Open the deployed URL in your browser.
3.  As long as **`node sync-server.js`** is running on your local machine, the deployed web page can safely make requests to `http://127.0.0.1:8787/sync` (via your browser) to fetch your solved problems.
4.  **This is secure**: Your private cookies remain entirely on your local machine (within `config.json` and the local server process) and are never exposed to the public internet hosting server!

