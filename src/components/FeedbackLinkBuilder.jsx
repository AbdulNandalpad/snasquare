import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

export default function FeedbackLinkBuilder() {
  const [f, setF] = useState({ name: '', company: '', role: '', draft: '' })
  const [copied, setCopied] = useState(false)

  const set = e => setF(v => ({ ...v, [e.target.name]: e.target.value }))

  const params = new URLSearchParams(Object.entries(f).filter(([, v]) => v.trim()))
  const link = `${window.location.origin}${window.location.pathname}#/feedback${
    params.toString() ? '?' + params.toString() : ''
  }`

  const copy = async () => {
    await navigator.clipboard.writeText(link)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const field =
    'w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-400'

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-xl mx-auto">
        <a href="#home" className="text-sm text-brand-600 hover:underline">
          ← snasquare.com
        </a>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">Create a feedback link</h1>
        <p className="mt-2 text-slate-600 text-sm">
          Write a draft testimonial in the client's voice. They open the link, tweak it if they like,
          and send.
        </p>
        <div className="mt-6 bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
          <input name="name" value={f.name} onChange={set} placeholder="Client name" className={field} />
          <div className="grid grid-cols-2 gap-4">
            <input name="role" value={f.role} onChange={set} placeholder="Role" className={field} />
            <input name="company" value={f.company} onChange={set} placeholder="Company" className={field} />
          </div>
          <textarea
            name="draft"
            rows={5}
            value={f.draft}
            onChange={set}
            placeholder="Draft testimonial, e.g. SNA Square delivered our RFID tracking in three weeks..."
            className={`${field} resize-none`}
          />
          <div className="p-3 rounded-xl bg-slate-100 text-xs text-slate-600 break-all">{link}</div>
          <button
            onClick={copy}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 text-white font-semibold"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Copied' : 'Copy link'}
          </button>
        </div>
      </div>
    </main>
  )
}
