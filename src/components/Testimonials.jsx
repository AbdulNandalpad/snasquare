import { Star, Quote } from 'lucide-react'
import testimonials from '../data/testimonials.json'

export default function Testimonials() {
  if (testimonials.length === 0) return null

  return (
    <section id="testimonials" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block mb-3 px-3 py-1 rounded-full bg-brand-50 text-brand-600 text-xs font-semibold tracking-wide uppercase border border-brand-100">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            What our clients say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <figure
              key={`${t.name}-${t.company}`}
              className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm flex flex-col"
            >
              <Quote size={24} className="text-brand-300 mb-4" />
              <blockquote className="text-slate-700 leading-relaxed flex-1">{t.quote}</blockquote>
              {t.rating > 0 && (
                <div className="flex gap-0.5 mt-5" aria-label={`${t.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map(n => (
                    <Star
                      key={n}
                      size={16}
                      className={n <= t.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}
                    />
                  ))}
                </div>
              )}
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold text-slate-900">{t.name}</span>
                <span className="text-slate-500">
                  {[t.role, t.company].filter(Boolean).length > 0 &&
                    `, ${[t.role, t.company].filter(Boolean).join(' · ')}`}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
