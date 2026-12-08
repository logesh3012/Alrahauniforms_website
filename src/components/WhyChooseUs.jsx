import { Clock, Users, Award, HeartHandshake } from 'lucide-react';
import { whyChooseUsData } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useCountUp } from '../hooks/useCountUp';
import SectionHeader from './SectionHeader';

const iconMap = {
  Clock,
  Users,
  Award,
  HeartHandshake,
};

function StatCounter({ stat, animate }) {
  const count = useCountUp(stat.value, animate, 1500);
  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center hover:bg-white/10 transition-colors">
      <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
        {count.toLocaleString()}
        <span className="text-amber-400">{stat.suffix}</span>
      </div>
      <p className="mt-2 text-xs sm:text-sm font-medium text-slate-300">
        {stat.label}
      </p>
    </div>
  );
}

export default function WhyChooseUs() {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <section className="py-20 lg:py-28 bg-slate-950 text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-orange-600/15 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"
      />

      <div ref={sectionRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={whyChooseUsData.eyebrow}
          title={whyChooseUsData.title}
          subtitle={whyChooseUsData.subtitle}
          dark
        />

        {/* Animated Key Statistics from Company Profile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-14 lg:mb-16">
          {whyChooseUsData.stats.map((stat, idx) => (
            <StatCounter key={idx} stat={stat} animate={isVisible} />
          ))}
        </div>

        {/* Company Strengths Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ${isVisible ? 'reveal-visible' : 'reveal-hidden'
            }`}
        >
          {whyChooseUsData.strengths.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Award;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-orange-500/50 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-orange-600/20 text-orange-400 border border-orange-500/30 flex items-center justify-center mb-4">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
