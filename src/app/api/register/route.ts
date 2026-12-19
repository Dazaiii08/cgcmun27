import { NextResponse } from 'next/server'
import { appendFile, mkdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { validate, type RegistrationInput } from '@/lib/registration'
import { SITE } from '@/data/site'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * Registrations are appended to a local file (one JSON object per line).
 * Default: data/registrations.jsonl — override with REGISTRATIONS_FILE.
 * NOTE: this works on a normal server/VPS. Serverless hosts (e.g. Vercel) have a read-only/ephemeral
 * filesystem — swap `save()` below for a database or Google Sheet before deploying there (see README).
 */
const FILE = process.env.REGISTRATIONS_FILE ?? path.join(/*turbopackIgnore: true*/ process.cwd(), 'data', 'registrations.jsonl')

async function save(record: object) {
  await mkdir(path.dirname(FILE), { recursive: true })
  await appendFile(FILE, JSON.stringify(record) + '\n', 'utf8')
}
async function emailExists(email: string) {
  try { return (await readFile(FILE, 'utf8')).split('\n').filter(Boolean).some((l) => { try { return JSON.parse(l).email === email } catch { return false } }) } catch { return false }
}

export async function POST(req: Request) {
  if (!SITE.registration.open) return NextResponse.json({ ok: false, error: 'Registration is not open yet.' }, { status: 403 })
  let body: RegistrationInput
  try { body = await req.json() } catch { return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 }) }
  if (body.website) return NextResponse.json({ ok: true, reference: 'CGCMUN-' + randomUUID().slice(0, 8).toUpperCase() }) // honeypot: silently drop bots
  const clean: RegistrationInput = {
    fullName: String(body.fullName ?? '').trim(), email: String(body.email ?? '').trim().toLowerCase(), mobile: String(body.mobile ?? '').trim(),
    institution: String(body.institution ?? '').trim(), city: String(body.city ?? '').trim(), country: String(body.country ?? '').trim(),
    pref1: String(body.pref1 ?? ''), pref2: String(body.pref2 ?? ''), pref3: String(body.pref3 ?? ''),
  }
  const errors = validate(clean)
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: 'Please correct the highlighted fields.', fields: errors }, { status: 422 })
  if (await emailExists(clean.email)) return NextResponse.json({ ok: false, error: 'This email address has already registered.', fields: { email: 'This email has already registered.' } }, { status: 409 })
  const reference = 'CGCMUN-' + randomUUID().slice(0, 8).toUpperCase()
  try {
    await save({ reference, submittedAt: new Date().toISOString(), ...clean })
  } catch (err) {
    console.error('registration save failed', err)
    return NextResponse.json({ ok: false, error: 'We could not save your application. Nothing was submitted. Please try again, or email the organisers.' }, { status: 500 })
  }
  return NextResponse.json({ ok: true, reference })
}
