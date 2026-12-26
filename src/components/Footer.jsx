import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Facebook,
  Instagram,
  ArrowRight,
} from 'lucide-react';
import { companyInfo, navLinks, servicesData } from '../data/companyData';

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-3"
            >
              <img
                src={companyInfo.logo}
                alt={`${companyInfo.name} Logo`}
                className="h-12 w-12 rounded-full object-contain drop-shadow-sm shrink-0"
              />
              <div>
                <span className="text-lg font-bold text-white block leading-none">
                  {companyInfo.name}
                </span>
                <span className="text-xs text-amber-400 block mt-1">
                  {companyInfo.legalName}
                </span>
              </div>
            </a>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {companyInfo.description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
                <Facebook className="w-4 h-4 text-orange-400" />
                <span>{companyInfo.socialHandle}</span>
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
                <Instagram className="w-4 h-4 text-orange-400" />
                <span>{companyInfo.socialHandle}</span>
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-orange-500" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Uniforms &amp; Services
            </h3>
            <ul className="space-y-2.5">
              {servicesData.slice(0, 6).map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('services');
                    }}
                    className="text-sm text-slate-400 hover:text-white transition-colors block"
                  >
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-1" />
                <span>
                  {companyInfo.address}
                  <br />
                  {companyInfo.cityCountry}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-orange-500 shrink-0 mt-1" />
                <div className="space-y-1">
                  {companyInfo.phones.map((phoneNumber) => (
                    <a
                      key={phoneNumber}
                      href={`tel:${phoneNumber.replace(/[^+\d]/g, '')}`}
                      className="hover:text-white transition-colors block"
                    >
                      {phoneNumber}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-orange-500 shrink-0 mt-1" />
                <div className="space-y-1">
                  {companyInfo.emails.map((emailAddress) => (
                    <a
                      key={emailAddress}
                      href={`mailto:${emailAddress}`}
                      className="hover:text-white transition-colors block break-all"
                    >
                      {emailAddress}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-orange-500 shrink-0" />
                <a
                  href={`https://${companyInfo.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {companyInfo.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
          <p>
            &copy; {currentYear} {companyInfo.name} ({companyInfo.legalName}). All rights reserved.
          </p>
          <p>Ajman, United Arab Emirates • {companyInfo.website}</p>
        </div>
      </div>
    </footer>
  );
}
