// Google Tag Manager snippet requested for GTM-KT7QH4H5. Keep the executable
// bytes here so the rendered tag and Content-Security-Policy hash always match.
const crypto = require('crypto');

const code = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`;

const cspHash = `'sha256-${crypto.createHash('sha256').update(code, 'utf8').digest('base64')}'`;
const tag = `<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KT7QH4H5"></script>
<script>${code}</script>`;

module.exports = { code, cspHash, tag };
