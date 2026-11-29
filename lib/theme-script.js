// The light/dark switch has to run before the first paint (no yellow flash for
// people who chose dark), so pages.js inlines public/theme.js into <head>:
// a separate <script src="/theme.js"> would block rendering for one round trip.
//
// The inline script is allowed by the CSP through its hash, so server.js reads
// the same file for `script-src 'self' <hash>` — both must stay in step.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const file = path.join(__dirname, '..', 'public', 'theme.js');
const code = fs.readFileSync(file, 'utf8');
const cspHash = `'sha256-${crypto.createHash('sha256').update(code, 'utf8').digest('base64')}'`;

module.exports = { code, cspHash };
