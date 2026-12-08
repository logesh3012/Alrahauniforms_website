import {
  Briefcase,
  UtensilsCrossed,
  Stethoscope,
  GraduationCap,
  HardHat,
  Shield,
  Palette,
  Cpu,
  Printer,
  ArrowRight,
} from 'lucide-react';
import { servicesData } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

const iconMap = {
  Briefcase,
  UtensilsCrossed,
  Stethoscope,
  GraduationCap,
  HardHat,
  Shield,
  Palette,
  Cpu,
  Printer,
};

export default function ServicesSection({ onSelectService }) {
  const [gridRef, gridVisible] = useScrollReveal();

  return (
    <section id="services" className="scroll-mt-20 py-20 lg:py-28 bg-slate-50 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Uniforms & Services"
          title="Complete Uniform Manufacturing, Printing & Embroidery Solutions"
          subtitle="We specialize in custom-designed uniforms manufactured in our Ajman factory alongside in-house Silk Screen Printing, Computerized Embroidery, and DTF Printing."
        />

        <div
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 ${gridVisible ? 'reveal-visible' : 'reveal-hidden'
            }`}
        >
          {servicesData.map((service) => {
            const IconComponent = iconMap[service.icon] || Briefcase;
            return (
              <article
                key={service.id}
                className="group relative flex flex-col justify-between bg-white rounded-2xl p-7 border border-slate-200/80 shadow-sm hover:shadow-xl hover:shadow-slate-900/5 hover:-translate-y-1.5 hover:border-orange-300 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-13 h-13 rounded-2xl bg-orange-50 text-orange-700 border border-orange-100 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white group-hover:border-orange-600 transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 text-slate-600">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-orange-700 hover:text-orange-900 group/btn cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
