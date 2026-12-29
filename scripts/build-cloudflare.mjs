import { mkdirSync, rmSync, copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
process.chdir(root);
// Deploy only the storefront. Legacy pages and source files stay out of public assets.
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
for (const file of ['index.html', 'account.html', 'contact.html', 'admin.html', 'seller.html', 'orders.html']) {
  copyFileSync(file, 'dist/' + file);
}
// Preserve the root homepage while retaining exact .html account URLs.
writeFileSync('dist/_redirects', '/ /index.html 200\n');
// Keep email confirmation/reset callbacks on the deployed storefront domain.
// Supabase must separately allow the exact production /account.html URL.
const path = 'dist/account.html';
let html = readFileSync(path, 'utf8');
const old = "const redirect='https://globalmallind-max.github.io/GlobalMall/account.html'";
const replacement = "const redirect=new URL('/account.html', location.origin).href";
if (html.includes(old)) {
  html = html.replace(old, replacement);
} else if (!html.includes(replacement)) {
  throw new Error('Account redirect changed; review the production callback before deployment.');
}
writeFileSync(path, html);
console.log('GlobalMall storefront ready in dist/');
