// Release gate: lists every ⟦FILL⟧ placeholder left in the repository. Run: npm run check
import fs from 'fs'; import path from 'path';
const skip = new Set(['node_modules', 'tools', 'tests', '.git', 'package-lock.json']);
let bad = 0;
const walk = (d) => { for (const f of fs.readdirSync(d)) { if (skip.has(f)) continue; const p = path.join(d, f);
  if (fs.statSync(p).isDirectory()) { walk(p); continue; }
  if (!/\.(md|html|js|css|csv|json|txt|svg|mmd|puml)$/.test(f)) continue;
  fs.readFileSync(p, 'utf8').split('\n').forEach((l, i) => { if (l.includes('\u27E6')) { console.log(`${p}:${i + 1}`); bad++; } }); } };
walk('.');
console.log(bad ? `${bad} placeholder(s) left. Fill them before tagging v1.0` : 'OK: no placeholders');
process.exit(bad ? 1 : 0);
