import { useEffect } from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';

/**
 * Accessible detail modal used across Services, Products, and Projects.
 */
export default function DetailModal({ item, onClose, onInquire }) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-[fadeInUp_0.2s_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details dialog"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-slate-700 hover:bg-slate-100 hover:text-slate-950 shadow-md transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {item.image && (
          <div className="relative h-56 sm:h-72 w-full overflow-hidden bg-slate-100">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
            {item.badge && (
              <span className="absolute bottom-4 left-6 px-3 py-1 rounded-full text-xs font-semibold bg-orange-600 text-white shadow">
                {item.badge}
              </span>
            )}
          </div>
        )}

        <div className="p-6 sm:p-8">
          {!item.image && item.badge && (
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 text-orange-700 border border-orange-200 mb-3">
              {item.badge}
            </span>
          )}
          <h3
            id="detail-modal-title"
            className="text-2xl sm:text-3xl font-bold text-slate-900 pr-8"
          >
            {item.title}
          </h3>
          {item.subtitle && (
            <p className="mt-1 text-sm font-medium text-orange-700">
              {item.subtitle}
            </p>
          )}

          <p className="mt-4 text-slate-600 leading-relaxed">
            {item.fullDescription || item.description}
          </p>

          {item.highlights && item.highlights.length > 0 && (
            <div className="mt-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 mb-3">
                Garment Range &amp; Specifications
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.highlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100"
                  >
                    <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onInquire(item.title);
                onClose();
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-orange-600 text-white font-semibold hover:bg-orange-700 shadow-lg shadow-orange-600/20 transition-all cursor-pointer"
            >
              <span>Request Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
