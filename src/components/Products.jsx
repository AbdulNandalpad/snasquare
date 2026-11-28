import { Check, ArrowRight, ArrowUpRight } from 'lucide-react'

const products = [
  {
    id: 'crm',
    tag: 'CRM module',
    title: 'Sales Cloud and Service Cloud',
    description:
      'Every customer, contact, asset, quote, job and invoice under one account — from first enquiry to payment.',
    points: [
      'Accounts, contacts and assets in one record',
      'Quotations the customer approves from a link',
      'Cases, work orders, dispatch and AMC contracts',
      'Invoices, purchase orders and payment tracking',
    ],
    image: 'img/bpmsquare/quotations.jpg',
    imageAlt: 'BPMSquare quotations list',
  },
  {
    id: 'wfm',
    tag: 'WFM module',
    title: 'Workforce Management',
    description:
      'Punch in by phone or kiosk with face and location. Hours land on projects by themselves and turn into invoices.',
    points: [
      'Attendance with face and location on every punch',
      'Live board, roster, leave and time summary',
      'Project costing with rates and budgets',
      'Customer invoice raised straight from the hours',
    ],
    image: 'img/bpmsquare/insights.jpg',
    imageAlt: 'BPMSquare hours by project',
    reverse: true,
  },
]

export default function Products() {
  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block mb-3 px-3 py-1 rounded-full bg-brand-50 text-brand-600 text-xs font-semibold tracking-wide uppercase border border-brand-100">
            Our product
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            One product. Two modules. One customer record.
          </h2>
          <p className="mt-4 text-slate-500 text-lg leading-relaxed">
            Switch on the parts you use. Each one appears the same day, on screen and on the API.
          </p>
        </div>

        <div className="mb-20 rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-brand-50 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <img src="img/bpmsquare/lockup.svg" alt="BPMSquare" className="h-14 sm:h-16 w-auto flex-none" />
          <p className="flex-1 text-center md:text-left text-slate-700 leading-relaxed">
            <span className="font-semibold text-slate-900">BPMSquare is the product SNA Square builds.</span>{' '}
            CRM and workforce management on one platform, used in production by real companies.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 flex-none">
            <a
              href="https://www.bpmsquare.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-colors shadow-md shadow-brand-500/30"
            >
              Visit bpmsquare.com <ArrowUpRight size={16} />
            </a>
            <a
              href="https://wa.me/917483984767"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold hover:border-brand-400 hover:text-brand-600 transition-colors"
            >
              Book a demo
            </a>
          </div>
        </div>

        <div className="space-y-20">
          {products.map(p => (
            <div
              key={p.id}
              className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                p.reverse ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div>
                <span className="inline-block mb-3 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold tracking-wide">
                  {p.tag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{p.description}</p>
                <ul className="mt-6 space-y-3">
                  {p.points.map(pt => (
                    <li key={pt} className="flex items-start gap-3 text-slate-700">
                      <span className="mt-0.5 flex-none p-1 rounded-full bg-brand-50 text-brand-600">
                        <Check size={14} />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://www.bpmsquare.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors"
                >
                  See this module on BPMSquare <ArrowRight size={16} />
                </a>
              </div>

              <div className="rounded-2xl bg-white shadow-xl shadow-brand-500/10 border border-slate-200 overflow-hidden">
                <img src={p.image} alt={p.imageAlt} loading="lazy" className="w-full h-auto block" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 rounded-2xl bg-slate-50 border border-slate-100 px-6 py-5 text-center">
          <p className="text-sm text-slate-600">
            <span className="font-semibold text-slate-800">Also from SNA Square:</span> RFID, IoT
            integration, HVAC automation, custom software, data &amp; analytics and IT consulting.{' '}
            <a href="#contact" className="font-semibold text-brand-600 hover:text-brand-700">
              Ask us
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
