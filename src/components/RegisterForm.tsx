'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Loader2, AlertCircle } from 'lucide-react'
import { COMMITTEE_OPTIONS, EMPTY, STEP_FIELDS, validate, type Errors, type RegistrationInput } from '@/lib/registration'
import { SITE } from '@/data/site'

const STEPS = ['You', 'Institution', 'Committees', 'Review']
type Status = 'idle' | 'submitting' | 'success' | 'error'

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold uppercase tracking-[.16em] text-wine">{label}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-sm text-brown/80">{hint}</p>}
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-terracotta"><AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden />{error}</p>}
    </div>
  )
}
const inputCls = (err?: string) => `w-full min-h-[52px] rounded-xl border bg-ivory px-4 text-base text-wine outline-none transition-[border-color,box-shadow] duration-150 focus:border-burgundy focus:shadow-[0_0_0_3px_rgba(116,44,48,.15)] ${err ? 'border-terracotta' : 'border-burgundy/30'}`

export default function RegisterForm() {
  const [step, setStep] = useState(0)
  const [v, setV] = useState<RegistrationInput>(EMPTY)
  const [touched, setTouched] = useState<Partial<Record<keyof RegistrationInput, boolean>>>({})
  const [serverErrors, setServerErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState(''); const [reference, setReference] = useState('')

  const errors = { ...validate(v), ...serverErrors }
  const show = (k: keyof RegistrationInput) => (touched[k] ? errors[k] : undefined)
  const set = (k: keyof RegistrationInput, val: string) => { setV((p) => ({ ...p, [k]: val })); if (serverErrors[k]) setServerErrors((p) => ({ ...p, [k]: undefined })) }
  const bind = (k: keyof RegistrationInput) => ({
    id: k, value: v[k] ?? '', onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => set(k, e.target.value), onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
    'aria-invalid': !!show(k), 'aria-describedby': show(k) ? `${k}-err` : undefined,
  })
  const stepValid = (s: number) => STEP_FIELDS[s].every((k) => !errors[k])
  const next = () => {
    setTouched((t) => ({ ...t, ...Object.fromEntries(STEP_FIELDS[step].map((k) => [k, true])) }))
    if (stepValid(step)) setStep((s) => s + 1)
  }

  async function submit() {
    if (Object.keys(validate(v)).length) { setStep(0); setTouched(Object.fromEntries(Object.keys(v).map((k) => [k, true]))); return }
    setStatus('submitting'); setMessage('')
    try {
      const res = await fetch('/api/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.ok && data.reference) { setReference(data.reference); setStatus('success'); return }
      if (data.fields) { setServerErrors(data.fields); setTouched(Object.fromEntries(Object.keys(v).map((k) => [k, true]))); setStep(0) }
      setMessage(data.error ?? 'Something went wrong. Your application was not submitted.'); setStatus('error')
    } catch {
      setMessage('We could not reach the server. Your application was not submitted. Check your connection and try again.'); setStatus('error')
    }
  }

  if (!SITE.registration.open) return <div className="rounded-2xl border border-dashed border-burgundy/40 p-10 text-center"><p className="eyebrow">Registration</p><p className="mt-3 font-serif text-2xl">Registration has not opened yet. Details will be announced soon.</p></div>

  if (status === 'success') {
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-burgundy/25 bg-ivory p-8 text-center sm:p-12" role="status">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-burgundy text-ivory"><Check size={30} /></span>
        <h2 className="mt-5 text-4xl">Application received.</h2>
        <p className="mx-auto mt-3 max-w-md text-brown">Thank you, {v.fullName.split(' ')[0]}. Your application has been saved. Keep your reference number:</p>
        <p className="mt-4 font-serif text-3xl tracking-wider text-burgundy">{reference}</p>
        <p className="mx-auto mt-5 max-w-md text-sm text-brown">The organisers will contact you at {v.email}. Questions? {SITE.contact.email}</p>
      </motion.div>
    )
  }

  const pending = SITE.registration
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); if (step < 3) next() }} className="rounded-3xl border border-burgundy/20 bg-ivory p-6 shadow-[0_30px_70px_-45px_rgba(84,39,45,.7)] sm:p-10">
      {/* Progress */}
      <ol className="mb-8 flex items-center gap-2" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s} className="flex flex-1 flex-col gap-2" aria-current={i === step ? 'step' : undefined}>
            <span className="h-1.5 overflow-hidden rounded-full bg-burgundy/15"><motion.span className="block h-full rounded-full bg-burgundy" initial={false} animate={{ width: i <= step ? '100%' : '0%' }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} /></span>
            <span className={`hidden text-[.65rem] font-bold uppercase tracking-[.16em] sm:block ${i === step ? 'text-burgundy' : 'text-brown/60'}`}>{i + 1}. {s}</span>
          </li>
        ))}
      </ol>
      <p className="mb-6 text-sm font-bold uppercase tracking-[.16em] text-burgundy sm:hidden">Step {step + 1} of 4 · {STEPS[step]}</p>

      {/* honeypot */}
      <div aria-hidden className="absolute -left-[9999px]"><input tabIndex={-1} autoComplete="off" name="website" value={v.website ?? ''} onChange={(e) => set('website', e.target.value)} /></div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={step} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }} className="space-y-5">
          {step === 0 && <>
            <Field id="fullName" label="Full name" error={show('fullName')}><input {...bind('fullName')} autoComplete="name" className={inputCls(show('fullName'))} /></Field>
            <Field id="email" label="Email address" error={show('email')}><input {...bind('email')} type="email" inputMode="email" autoComplete="email" className={inputCls(show('email'))} /></Field>
            <Field id="mobile" label="Mobile number" error={show('mobile')} hint="Include country code if outside India."><input {...bind('mobile')} type="tel" inputMode="tel" autoComplete="tel" className={inputCls(show('mobile'))} /></Field>
          </>}
          {step === 1 && <>
            <Field id="institution" label="School / college / university" error={show('institution')}><input {...bind('institution')} autoComplete="organization" className={inputCls(show('institution'))} /></Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="city" label="City" error={show('city')}><input {...bind('city')} autoComplete="address-level2" className={inputCls(show('city'))} /></Field>
              <Field id="country" label="Country" error={show('country')}><input {...bind('country')} autoComplete="country-name" className={inputCls(show('country'))} /></Field>
            </div>
          </>}
          {step === 2 && <>
            {(['pref1', 'pref2', 'pref3'] as const).map((k, i) => (
              <Field key={k} id={k} label={`${['First', 'Second', 'Third'][i]} preference${i ? ' (optional)' : ''}`} error={show(k)}>
                <select {...bind(k)} className={inputCls(show(k))}>
                  <option value="">{i ? 'No preference' : 'Select a committee'}</option>
                  {COMMITTEE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </Field>
            ))}
            <p className="text-sm text-brown">Allocation is decided by the organisers. Preferences are not a guarantee.</p>
          </>}
          {step === 3 && (
            <div>
              <h2 className="text-2xl">Review your application</h2>
              <dl className="mt-4 divide-y divide-burgundy/15 border-y border-burgundy/15 text-sm">
                {[
                  ['Name', v.fullName], ['Email', v.email], ['Mobile', v.mobile], ['Institution', v.institution], ['City', `${v.city}, ${v.country}`],
                  ['Preferences', [v.pref1, v.pref2, v.pref3].filter(Boolean).map((s) => COMMITTEE_OPTIONS.find((o) => o.value === s)?.label.split(' — ')[0]).join(' → ')],
                  ['Fee', pending.fee ?? 'To be announced'], ['Deadline', pending.deadline ?? 'To be announced'],
                ].map(([k, val]) => <div key={k} className="flex justify-between gap-4 py-3"><dt className="font-bold uppercase tracking-[.12em] text-terracotta">{k}</dt><dd className="text-right">{val}</dd></div>)}
              </dl>
              <p className="mt-4 text-sm text-brown">No payment is taken on this site.</p>
              {status === 'error' && <p role="alert" className="mt-4 flex items-start gap-2 rounded-xl bg-terracotta/10 p-4 text-sm font-medium text-terracotta"><AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden />{message}</p>}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex items-center justify-between gap-3">
        <button type="button" className="btn btn-ghost" disabled={step === 0 || status === 'submitting'} onClick={() => setStep((s) => s - 1)}>Back</button>
        {step < 3 ? (
          <button type="button" className="btn btn-primary" onClick={next}>Continue</button>
        ) : (
          <button type="button" className="btn btn-primary relative min-w-[190px] overflow-hidden" onClick={submit} disabled={status === 'submitting'} aria-live="polite">
            {status === 'submitting' && <motion.span aria-hidden className="absolute inset-y-0 left-0 bg-wine-deep/60" initial={{ width: '8%' }} animate={{ width: '92%' }} transition={{ duration: 6, ease: [0.1, 0.8, 0.3, 1] }} />}
            <span className="relative flex items-center gap-2">{status === 'submitting' ? <><Loader2 size={16} className="animate-spin" aria-hidden /> Submitting…</> : status === 'error' ? 'Try again' : 'Submit application'}</span>
          </button>
        )}
      </div>
    </form>
  )
}
