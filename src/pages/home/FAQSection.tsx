import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ChevronDown } from 'lucide-react'
import { FAQS } from './data'

export default function FAQSection() {
  const faqRef = useRef<HTMLDivElement>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useGSAP(
    () => {
      if (!faqRef.current) return

      gsap.fromTo('.faq-header', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.6, ease: 'expo.out',
        scrollTrigger: { trigger: faqRef.current, start: 'top 80%' },
      })

      gsap.fromTo('.faq-item', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'expo.out',
        scrollTrigger: { trigger: '.faq-list', start: 'top 85%' },
      })
    },
    { scope: faqRef }
  )

  return (
    <section ref={faqRef} className="bg-brand-blue section-padding">
      <div className="max-w-[800px] mx-auto px-6 lg:px-10">
        <div className="faq-header text-center mb-10">
          <h2 className="font-teko font-semibold text-[36px] lg:text-[52px] uppercase text-white">
            常见问题
          </h2>
        </div>

        <div className="faq-list">
          {FAQS.map((faq, i) => {
            const isOpen = openFaq === i
            return (
              <div key={i} className="faq-item border-b border-border-dark">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full flex items-center justify-between py-6 text-left cursor-pointer group"
                >
                  <span className="font-inter font-semibold text-[16px] text-white pr-4 group-hover:text-brand-gold transition-colors duration-300">
                    {faq.q}
                  </span>
                  <span
                    className="shrink-0 text-text-muted transition-transform duration-300"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  >
                    <ChevronDown size={20} />
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-400 ease-out"
                  style={{ maxHeight: isOpen ? '300px' : '0px', opacity: isOpen ? 1 : 0 }}
                >
                  <p className="font-inter text-[15px] text-text-secondary leading-[1.7] pb-6">
                    {faq.a}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
