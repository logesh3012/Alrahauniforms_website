import { ArrowUpRight, PackageCheck } from 'lucide-react';
import { productsData } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

export default function ProductsSection({ onSelectProduct }) {
  const [gridRef, gridVisible] = useScrollReveal();

  return (
    <section id="products" className="scroll-mt-20 py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Uniform Product Catalogue"
          title="Custom Uniform Lines & Branding Solutions"
          subtitle="Explore our complete product catalog covering Corporate Wear, Hotel & Hospitality, Medical, School, Industrial & Security Uniforms, plus Embroidery and Printing."
        />

        <div
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 ${gridVisible ? 'reveal-visible' : 'reveal-hidden'
            }`}
        >
          {productsData.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-orange-300 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/80 text-white backdrop-blur-md">
                  <PackageCheck className="w-3.5 h-3.5 text-amber-400" />
                  {product.badge}
                </span>
              </div>

              <div className="flex-1 flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-orange-700 mb-1.5">
                    {product.subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-slate-900 leading-snug">
                    {product.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-orange-600 transition-colors cursor-pointer"
                  >
                    <span>Product Details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
