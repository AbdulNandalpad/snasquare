import { ArrowRight, MessageCircle, Users, Clock } from 'lucide-react'

const BPM_URL = 'https://www.bpmsquare.com/'
const WHATSAPP_URL = 'https://wa.me/917483984767'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #dde3fd 0%, #e4d6fb 30%, #d7e6fd 65%, #f8fafc 100%)',
      }}
    >
      <div className="absolute -top-32 -right-24 w-[600px] h-[600px] rounded-full bg-brand-300 opacity-50 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-24 w-[500px] h-[500px] rounded-full bg-violet-300 opacity-50 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-20 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="text-center lg:text-left">
          <span className="inline-block mb-5 px-3 py-1 rounded-full bg-white/70 text-brand-600 text-xs font-semibold tracking-wide uppercase border border-brand-100">
            15 Years of Expertise
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight tracking-tight">
            CRM and Workforce Management,{' '}
            <span className="text-brand-500">one platform.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            SNA Square builds{' '}
            <a href={BPM_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-slate-900 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-500">BPMSquare</a>{' '}
            — customers,
            quotes, jobs, attendance, projects and invoices on one record. No spreadsheets, no
            timesheets.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-white text-slate-800 text-sm font-semibold shadow-sm">
              <Users size={16} className="text-brand-500" /> CRM · Sales &amp; Service Cloud
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-white text-slate-800 text-sm font-semibold shadow-sm">
              <Clock size={16} className="text-brand-500" /> WFM · Workforce Management
            </span>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-all shadow-md hover:shadow-lg"
            >
              <MessageCircle size={18} />
              Book a demo
            </a>
            <a
              href={BPM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-all shadow-md shadow-brand-500/30 hover:shadow-lg"
            >
              <img src="img/bpmsquare/mark.svg" alt="" className="h-5 w-5" />
              Visit BPMSquare
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        <div className="relative">
          <a
            href={BPM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open BPMSquare"
            className="block rounded-2xl bg-white shadow-2xl shadow-brand-500/20 border border-slate-200 overflow-hidden transition-transform hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-100 border-b border-slate-200">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="ml-3 text-xs text-slate-500 font-mono">app.bpmsquare.com</span>
            </div>
            <img
              src="img/bpmsquare/dashboard.jpg"
              alt="BPMSquare dashboard"
              className="w-full h-auto block"
            />
          </a>
          <p className="mt-3 text-center lg:text-right text-xs text-slate-500">
            Real product screens. Company and employee names are fictional.
          </p>
        </div>
      </div>
    </section>
  )
}
