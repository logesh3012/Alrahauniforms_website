import { Target, Eye, Shield, CheckCircle2, Workflow, ArrowRight } from 'lucide-react';
import { aboutData, companyInfo } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

export default function AboutSection() {
  const [contentRef, contentVisible] = useScrollReveal();
  const [valuesRef, valuesVisible] = useScrollReveal();
  const [flowRef, flowVisible] = useScrollReveal();

  return (
    <section id="about" className="scroll-mt-20 py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={aboutData.eyebrow}
          title={aboutData.title}
          subtitle={aboutData.intro}
        />

        {/* Intro + Background & History */}
        <div
          ref={contentRef}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
            contentVisible ? 'reveal-visible' : 'reveal-hidden'
          }`}
        >
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/10 border border-slate-200">
              <img
                src={aboutData.image}
                alt={aboutData.imageAlt}
                loading="lazy"
                className="w-full h-72 sm:h-96 lg:h-[430px] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 text-white">
                <div className="bg-slate-950/80 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/15">
                  <p className="text-[11px] uppercase tracking-widest text-amber-300 font-semibold">
                    Middle East Heritage
                  </p>
                  <p className="text-lg font-bold">22+ Years Experience</p>
                </div>
                <div className="bg-orange-600/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-orange-400/30">
                  <p className="text-[11px] uppercase tracking-widest text-orange-100 font-semibold">
                    In-House Ajman Factory
                  </p>
                  <p className="text-sm font-bold">25,000–50,000 Pcs / Month</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                We Are {companyInfo.name}
              </h3>
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                {aboutData.background}
              </p>
            </div>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-orange-300 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-orange-600/10 text-orange-700 flex items-center justify-center mb-3">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-1.5">Quality Control</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {aboutData.mission}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-300 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-700 flex items-center justify-center mb-3">
                  <Eye className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-1.5">Direct Factory Advantage</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {aboutData.vision}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values & Factory Highlights */}
        <div
          ref={valuesRef}
          className={`mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 ${
            valuesVisible ? 'reveal-visible' : 'reveal-hidden'
          }`}
        >
          <div className="lg:col-span-7 bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200/80">
            <div className="flex items-center gap-2.5 mb-6">
              <Shield className="w-5 h-5 text-orange-600" />
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Core Strengths &amp; Commitments
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {aboutData.coreValues.map((val, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                    <h4 className="font-bold text-slate-900">{val.title}</h4>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="flex items-center gap-2.5 mb-6">
              <Workflow className="w-5 h-5 text-amber-400" />
              <h3 className="text-xl sm:text-2xl font-bold">
                In-House Factory Capacity
              </h3>
            </div>
            <div className="space-y-5 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-slate-800">
              {aboutData.achievements.map((item, idx) => (
                <div key={idx} className="relative pl-8">
                  <span className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-slate-900 border-2 border-amber-400 flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                    {item.year}
                  </span>
                  <h4 className="text-base font-bold text-white mt-0.5">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 15-Step Garment Manufacturing Flow Chart from Profile Page 10 */}
        <div
          ref={flowRef}
          className={`mt-12 lg:mt-16 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-9 border border-slate-800 shadow-xl ${
            flowVisible ? 'reveal-visible' : 'reveal-hidden'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                Factory Process
              </span>
              <h3 className="text-xl sm:text-2xl font-bold mt-1">
                Our Garment Manufacturing Flow Chart
              </h3>
            </div>
            <span className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-slate-200 self-start sm:self-center">
              15-Stage Quality-Monitored Workflow
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {aboutData.manufacturingFlow.map((step, idx) => (
              <div
                key={idx}
                className="relative flex items-center gap-2.5 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/60 hover:bg-white/10 transition-colors"
              >
                <span className="w-6 h-6 rounded-full bg-orange-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-100 leading-snug">
                  {step}
                </span>
                {idx < aboutData.manufacturingFlow.length - 1 && (
                  <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-slate-500 ml-auto shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
