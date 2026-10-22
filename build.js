const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const dist = path.join(root, 'dist');
fs.mkdirSync(dist, { recursive: true });
for (const name of ['index.html', 'marketing.html', 'privacy-policy.html', 'terms.html', 'manifest.json', 'sw.js', 'teleprompter-utils.js', 'icon-192.png', 'icon-512.png', 'locales']) {
  fs.cpSync(path.join(root, name), path.join(dist, name), { recursive: true });
}
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
fs.writeFileSync(path.join(dist, 'demo.html'), html.replace('<body>', '<body data-demo="true">'));
for (const name of ['index.html', 'demo.html']) {
  const page = fs.readFileSync(path.join(dist, name), 'utf8');
  for (const match of page.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/g)) {
    const reference = match[1];
    if (/^(?:[a-z]+:|#|\/\/)/i.test(reference)) continue;
    const target = path.resolve(dist, reference.split(/[?#]/)[0]);
    if (reference.startsWith('/') || !target.startsWith(dist + path.sep) || !fs.existsSync(target)) {
      throw new Error(name + ': missing or non-relative asset ' + reference);
    }
  }
}
console.log('Built and verified dist/index.html and dist/demo.html');
