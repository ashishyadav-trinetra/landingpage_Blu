const fs = require('fs');
const path = require('path');

const srcFile  = path.join(__dirname, 'public', 'index.html');
const distDir  = path.join(__dirname, 'dist');
const distFile = path.join(distDir, 'index.html');

// Read env variable; fall back to the live domain
const bluHandsUrl = process.env.BLUHANDS_URL || 'https://bluhands.dev';

// Derive a clean host for display (strips https://)
const bluHandsHost = bluHandsUrl.replace(/^https?:\/\//, '');

// Read source HTML
let html = fs.readFileSync(srcFile, 'utf8');

// 1. Replace all href/src URLs
html = html.replace(/https:\/\/bluhands\.dev/g, bluHandsUrl);

// 2. Replace the address-bar display label inside the mockup
html = html.replace(/app\.bluhands\.dev/g, 'app.' + bluHandsHost);

// Write to dist/
if (!fs.existsSync(distDir)) fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(distFile, html, 'utf8');

console.log(`✅  Built → dist/index.html`);
console.log(`   BLUHANDS_URL  = ${bluHandsUrl}`);
console.log(`   display host  = app.${bluHandsHost}`);
