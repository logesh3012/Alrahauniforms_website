import { Building2 } from 'lucide-react';
import { clientsList } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

/**
 * Displays the exact "Our Clients" list extracted from Page 11 of the company profile PDF.
 */
export default function TestimonialsSection() {
  const [clientsRef, clientsVisible] = useScrollReveal();

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={clientsRef}
          className={clientsVisible ? 'reveal-visible' : 'reveal-hidden'}
        >
          <SectionHeader
            eyebrow="Our Clients"
            title="Organizations Featured in Our Company Profile"
            subtitle="Clients served by NEW AL RAHA Uniforms (AL RAHA SILK SCREEN TRADING LLC)."
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {clientsList.map((clientName, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center text-center p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-orange-300 hover:bg-white hover:shadow-md transition-all min-h-[82px]"
              >
                <Building2 className="w-4 h-4 text-orange-600 mb-1.5 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
                  {clientName}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
