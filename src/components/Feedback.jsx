import { useState } from 'react'
import { Star, MessageCircle, Mail, Check } from 'lucide-react'

const WHATSAPP = '917483984767'
const EMAIL = 'sna2care@gmail.com'

function readParams() {
  const query = window.location.hash.split('?')[1] || ''
  const p = new URLSearchParams(query)
  return {
    name: p.get('name') || '',
    company: p.get('company') || '',
    role: p.get('role') || '',
    quote: p.get('draft') || '',
  }
}

export default function Feedback() {
  const initial = readParams()
  const hasDraft = Boolean(initial.quote)
  const [form, setForm] = useState({ ...initial, rating: 5, consent: true })
  const [sent, setSent] = useState(false)

  const set = e => {
    const { name, value, type, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const valid = form.name.trim() && form.quote.trim() && form.consent

  const buildMessage = () => {
    const entry = {
      name: form.name.trim(),
      role: form.role.trim(),
      company: form.company.trim(),
      rating: form.rating,
      quote: form.quote.trim(),
    }
    return `Testimonial for SNA Square\n\n${JSON.stringify(entry, null, 2)}\n\nI agree SNA Square may publish this on snasquare.com.`
  }

  const send = channel => {
    const msg = buildMessage()
    const url =
      channel === 'whatsapp'
        ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`
        : `mailto:${EMAIL}?subject=${encodeURIComponent('Testimonial from ' + form.name)}&body=${encodeURIComponent(msg)}`
    window.open(url, '_blank', 'noopener')
    setSent(true)
  }

  const field =
    'w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent'

  return (
    <main
      className="min-h-screen py-10 px-6"
      style={{ background: 'linear-gradient(135deg, #dde3fd 0%, #e4d6fb 30%, #d7e6fd 65%, #f8fafc 100%)' }}
    >
      <div className="max-w-xl mx-auto">
        <a href="#home" aria-label="SNA Square">
          <img src="img/logo1.svg" alt="SNA Square" className="h-9 brightness-0" />
        </a>
        <h1 className="mt-8 text-3xl font-bold text-slate-900 tracking-tight">
          {initial.name ? `Hi ${initial.name.split(' ')[0]}, ` : ''}a quick word about working with us?
        </h1>
        <p className="mt-3 text-slate-600">
          {hasDraft
            ? "We've drafted a few lines based on our work together. Edit anything, or just tap send."
            : 'Two minutes is plenty. A line or two about what we delivered is all we need.'}
        </p>

        <div className="mt-8 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          <div>
            <p className="block text-sm font-medium text-slate-700 mb-2">How was it?</p>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(n => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setForm(f => ({ ...f, rating: n }))}
                  aria-label={`${n} stars`}
                >
                  <Star
                    size={32}
                    className={n <= form.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="quote">
              Your feedback
            </label>
            <textarea
              id="quote"
              name="quote"
              rows={5}
              value={form.quote}
              onChange={set}
              placeholder="What did we help you with, and how did it go?"
              className={`${field} resize-none`}
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <input name="name" value={form.name} onChange={set} placeholder="Your name" className={field} />
            <input name="role" value={form.role} onChange={set} placeholder="Role" className={field} />
            <input name="company" value={form.company} onChange={set} placeholder="Company" className={field} />
          </div>

          <label className="flex items-start gap-3 text-sm text-slate-600">
            <input type="checkbox" name="consent" checked={form.consent} onChange={set} className="mt-1" />
            I'm happy for SNA Square to publish this on snasquare.com after review.
          </label>

          {sent ? (
            <p className="flex items-center gap-2 text-emerald-600 font-medium">
              <Check size={18} /> Thank you! Just press send in the message that opened.
            </p>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                disabled={!valid}
                onClick={() => send('whatsapp')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <MessageCircle size={18} /> Send on WhatsApp
              </button>
              <button
                disabled={!valid}
                onClick={() => send('email')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 text-slate-800 font-semibold hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Mail size={18} /> Send by email
              </button>
            </div>
          )}
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">
          SNA Square · CRM and Workforce Management · snasquare.com
        </p>
      </div>
    </main>
  )
}
