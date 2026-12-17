// Live HTTP smoke check for the public WhoSent static page.
// This verifies the deployed artifact, not interactive browser behaviour.
const url = process.env.WHOSENT_URL || "https://rpdautomations.onrender.com/whosent.html";
const response = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(15000) });
if (!response.ok) throw new Error(`WhoSent returned HTTP ${response.status}`);
const html = await response.text();
const required = [
  "Send a little Christmas magic",
  "Make a Christmas card",
  "Who could it be?",
  "Reveal sender",
  "Report unwanted content",
  "Fictional Christmas prototype",
  "No real gifts or payments"
];
const missing = required.filter(value => !html.includes(value));
if (missing.length) throw new Error(`Deployed page missing expected content: ${missing.join(", ")}`);
if (!html.includes('name="viewport"')) throw new Error("Mobile viewport metadata missing");
if (!html.includes('prefers-reduced-motion')) throw new Error("Reduced-motion support missing");
if (!html.includes('autocomplete="off"')) throw new Error("Expected privacy-conscious form autocomplete setting missing");
console.log(`WhoSent HTTP smoke passed: ${response.status}; final URL ${response.url}; ${required.length} content checks; mobile and reduced-motion markers present.`);
