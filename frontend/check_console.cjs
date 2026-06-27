const puppeteer = require('puppeteer');

(async () => {
  console.log("Launching headless Firefox...");
  const browser = await puppeteer.launch({
    product: 'firefox',
    executablePath: '/usr/bin/firefox',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();

  page.on('console', msg => {
    console.log(`[BROWSER CONSOLE] ${msg.type().toUpperCase()}: ${msg.text()}`);
  });

  page.on('pageerror', err => {
    console.error(`[BROWSER EXCEPTION]`, err);
  });

  console.log("Navigating to http://localhost:5175/ ...");
  await page.goto('http://localhost:5175/', { waitUntil: 'networkidle0' });

  console.log("Waiting 2 seconds for boot animation...");
  await new Promise(r => setTimeout(r, 2000));

  console.log("Clicking [ Access Core Matrix ] button...");
  
  // Find button by text contents or ID
  const success = await page.evaluate(() => {
    const btn = document.getElementById('launchBtn');
    if (btn) {
      btn.click();
      return true;
    }
    return false;
  });

  if (success) {
    console.log("Clicked! Waiting 3 seconds for render...");
    await new Promise(r => setTimeout(r, 3000));
  } else {
    console.log("Launch button not found!");
  }

  console.log("Taking screenshot of the page...");
  await page.screenshot({ path: 'screenshot.png' });
  console.log("Screenshot saved to screenshot.png");

  await browser.close();
  console.log("Finished diagnostics.");
})();
