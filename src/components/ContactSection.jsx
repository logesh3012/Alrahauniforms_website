import { useEffect, useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Send,
  CheckCircle2,
  MessageCircle,
  Facebook,
  Instagram,
} from 'lucide-react';
import { companyInfo } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export default function ContactSection({ prefillSubject }) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sectionRef, isVisible] = useScrollReveal();

  useEffect(() => {
    if (prefillSubject) {
      setFormData((prev) => ({
        ...prev,
        subject: `Uniform Enquiry: ${prefillSubject}`,
      }));
      setSubmitted(false);
    }
  }, [prefillSubject]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please specify a subject.';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter at least 10 characters in your message.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
    setErrors({});
  };

  const whatsappText = encodeURIComponent(
    `Hello ${companyInfo.name}, I would like to enquire about custom uniforms.`
  );
  const whatsappUrl = `https://wa.me/${companyInfo.whatsappNumber}?text=${whatsappText}`;

  return (
    <section id="contact" className="scroll-mt-20 py-20 lg:py-28 bg-white">
      <div
        ref={sectionRef}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <SectionHeader
          eyebrow="Contact Us"
          title="Connect With NEW AL RAHA Uniforms — Ajman, UAE"
          subtitle="Request a quotation for custom Corporate, Hospitality, Medical, School, Industrial, or Security uniforms, Silk Screen Printing, Computerized Embroidery, and DTF Printing."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Contact Info + Map + WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-950 text-white rounded-3xl p-7 sm:p-8 shadow-xl space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-1">{companyInfo.name}</h3>
                <p className="text-xs font-medium text-amber-300">
                  {companyInfo.arabicName} • {companyInfo.legalName}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-orange-600/20 text-orange-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Factory &amp; Office Address
                    </p>
                    <p className="text-sm text-slate-100 mt-0.5">
                      {companyInfo.address}
                      <br />
                      {companyInfo.cityCountry}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-orange-600/20 text-orange-400 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Phone &amp; WhatsApp
                    </p>
                    <div className="space-y-1 mt-0.5">
                      <a
                        href={`tel:${companyInfo.phone.replace(/[^+\d]/g, '')}`}
                        className="text-sm text-slate-100 hover:text-amber-300 transition-colors block"
                      >
                        {companyInfo.phone}
                      </a>
                      <a
                        href={`tel:${companyInfo.secondaryPhone.replace(/[^+\d]/g, '')}`}
                        className="text-sm text-slate-100 hover:text-amber-300 transition-colors block"
                      >
                        {companyInfo.secondaryPhone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-orange-600/20 text-orange-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Official Emails
                    </p>
                    <div className="space-y-1 mt-0.5">
                      <a
                        href={`mailto:${companyInfo.email}`}
                        className="text-sm text-slate-100 hover:text-amber-300 transition-colors block break-all"
                      >
                        {companyInfo.email}
                      </a>
                      <a
                        href={`mailto:${companyInfo.secondaryEmail}`}
                        className="text-sm text-slate-100 hover:text-amber-300 transition-colors block break-all"
                      >
                        {companyInfo.secondaryEmail}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-orange-600/20 text-orange-400 flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Website
                    </p>
                    <a
                      href={`https://${companyInfo.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-slate-100 hover:text-amber-300 transition-colors mt-0.5 inline-block"
                    >
                      {companyInfo.website}
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Direct Button + Social Links */}
              <div className="pt-4 border-t border-slate-800 space-y-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors shadow-lg shadow-emerald-600/20"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Chat on WhatsApp ({companyInfo.phone})</span>
                </a>

                <div className="pt-1 space-y-2">
                  <span className="text-xs font-medium text-slate-400 block">
                    Social Pages:
                  </span>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-200">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
                      <Facebook className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                      <span>{companyInfo.socialHandle}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
                      <Instagram className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                      <span>{companyInfo.socialHandle}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Integration (Ajman Industrial Area 2) */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100 h-60">
              <iframe
                title="NEW AL RAHA Uniforms Location Map - New Industrial Area 2, Ajman, UAE"
                src={companyInfo.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Enquiry Form */}
          <div className="lg:col-span-7 bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              Request a Uniform Quotation
            </h3>
            <p className="text-sm sm:text-base text-slate-600 mb-7">
              Tell us your uniform category, quantity, and embroidery or printing requirements.
            </p>

            {submitted ? (
              <div className="bg-white rounded-2xl p-8 border border-emerald-200 text-center shadow-sm">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">
                  Enquiry Prepared Successfully
                </h4>
                <p className="mt-2 text-slate-600 max-w-md mx-auto text-sm sm:text-base">
                  Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. Your message regarding{' '}
                  <span className="font-semibold text-slate-900">{formData.subject}</span> is ready to send to {companyInfo.email}.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`mailto:${companyInfo.email}?cc=${companyInfo.secondaryEmail}&subject=${encodeURIComponent(
                      formData.subject
                    )}&body=${encodeURIComponent(
                      `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\n${formData.message}`
                    )}`}
                    className="px-5 py-2.5 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors"
                  >
                    Open in Email Client
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData(initialForm);
                      setSubmitted(false);
                    }}
                    className="px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className={`w-full px-4 py-3 rounded-xl bg-white border text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-600 transition ${
                        errors.name ? 'border-red-400' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className={`w-full px-4 py-3 rounded-xl bg-white border text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-600 transition ${
                        errors.email ? 'border-red-400' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+971 55 947 3665"
                      className={`w-full px-4 py-3 rounded-xl bg-white border text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-600 transition ${
                        errors.phone ? 'border-red-400' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Corporate / Hospitality / Industrial Uniforms"
                      className={`w-full px-4 py-3 rounded-xl bg-white border text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-600 transition ${
                        errors.subject ? 'border-red-400' : 'border-slate-300'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Specify uniform type (Corporate, Hotel, Medical, School, Industrial, Security), quantity, sizes, and embroidery/printing needs..."
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-600 transition resize-y ${
                      errors.message ? 'border-red-400' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-orange-600 text-white font-semibold hover:bg-orange-700 shadow-lg shadow-orange-600/25 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Enquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
