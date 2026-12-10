// Makes the English Shortcut access code for one or more phone numbers (no database, nothing is written):
//   node --env-file=.env.local scripts/shortcut-code.mjs 0612345678 +212 6 98 76 54 32
// Same maths as src/lib/shortcut-access.ts.
import { createHmac } from 'node:crypto'
const secret = process.env.SHORTCUT_SECRET || process.env.VIIZA_SESSION_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || ''
if (!secret) { console.error('No secret: run with --env-file=.env.local'); process.exit(1) }
const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
const norm = r => String(r).replace(/\D/g, '').slice(-9)
const code = p => { const d = createHmac('sha256', secret).update('shortcut-code:' + norm(p)).digest(); let o = ''; for (let i = 0; i < 8; i++) o += A[d[i] % A.length]; return o.slice(0, 4) + '-' + o.slice(4) }
const nums = process.argv.slice(2)
for (const n of nums) console.log(`${n}  ->  ${norm(n).length === 9 ? code(n) : 'number must have 9+ digits'}`)
