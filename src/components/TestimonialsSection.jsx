import { Building2 } from 'lucide-react';
import { clientsList, companyInfo } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

/**
 * Displays the exact "Our Clients" visual logo sheet and client list
 * extracted from Page 11 of the company profile PDF.
 */
export default function TestimonialsSection() {
  const [clientsRef, clientsVisible] = useScrollReveal();

  return (
    <section id="clients" className="scroll-mt-20 py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={clientsRef}
          className={clientsVisible ? 'reveal-visible' : 'reveal-hidden'}
        >
          <SectionHeader
            eyebrow="Our Clients"
            title="Clients Featured in Our Company Profile"
            subtitle={`Organizations served by ${companyInfo.name} (${companyInfo.legalName}).`}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Actual Client Logos Image from PDF Page 11 */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-4 sm:p-6 border border-slate-200/90 shadow-sm">
              <img
                src={companyInfo.clientsSheetImage}
                alt={`${companyInfo.name} client logos`}
                loading="lazy"
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>

            {/* Client Names Grid */}
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {clientsList.map((clientName, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center text-center p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-orange-300 hover:bg-white hover:shadow-md transition-all min-h-[76px]"
                >
                  <Building2 className="w-4 h-4 text-orange-600 mb-1 shrink-0" />
                  <span className="text-xs font-bold text-slate-800 leading-snug">
                    {clientName}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
