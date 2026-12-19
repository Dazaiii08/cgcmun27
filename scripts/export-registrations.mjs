// Usage: node scripts/export-registrations.mjs  →  writes registrations.csv
import fs from 'node:fs'
const file = process.env.REGISTRATIONS_FILE ?? 'data/registrations.jsonl'
if (!fs.existsSync(file)) { console.log('No registrations yet.'); process.exit(0) }
const rows = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l))
const cols = ['reference', 'submittedAt', 'fullName', 'email', 'mobile', 'institution', 'city', 'country', 'pref1', 'pref2', 'pref3']
const esc = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`
fs.writeFileSync('registrations.csv', [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n'))
console.log(`Exported ${rows.length} registrations to registrations.csv`)
