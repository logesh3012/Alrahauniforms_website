import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * Consistent editorial section heading with eyebrow badge, title, and subtitle.
 */
export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
}) {
  const [ref, isVisible] = useScrollReveal();
  const isCenter = align === 'center';

  return (
    <div
      ref={ref}
      className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : 'text-left'} mb-12 lg:mb-16 ${isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4 ${dark
            ? 'bg-orange-500/15 text-orange-300 border border-orange-400/25'
            : 'bg-orange-50 text-orange-700 border border-orange-200/80'
            }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${dark ? 'bg-amber-400' : 'bg-orange-600'
              }`}
          />
          {eyebrow}
        </div>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight tracking-tight ${dark ? 'text-white' : 'text-slate-900'
          }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'
            }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
