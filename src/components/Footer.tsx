import React from 'react';
import { Phone, MapPin, Calendar, Clock } from 'lucide-react';
import Logo from './Logo';
import { useI18n } from '../i18n/LanguageProvider';
import { homePath, servicesPath, aboutPath, contactPath, faqPath, articlesIndexPath } from '../i18n/config';
import { trackBookingOpen, trackPhoneClick } from '../lib/analytics';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const { t, content, lang } = useI18n();
  const homeHref = homePath(lang);
  const clinic = content.clinic;

  return (
    <footer className="bg-[#0F172A] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          <div className="lg:col-span-5 space-y-4">
            <Logo size="md" textColor="light" />
            <p className="font-sans text-xs text-slate-400 leading-relaxed font-light mt-3">{t('footer.about')}</p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-header text-sm font-bold text-white border-b border-[#0369A1] pb-2 inline-block">{t('footer.quick')}</h4>
            <ul className="font-sans space-y-2 text-xs text-slate-400 font-light">
              <li><a href={homeHref} className="hover:text-[#38BDF8] transition-colors">{t('footer.home')}</a></li>
              <li><a href={aboutPath(lang)} className="hover:text-[#38BDF8] transition-colors">{t('footer.doctors')}</a></li>
              <li><a href={servicesPath(lang)} className="hover:text-[#38BDF8] transition-colors">{t('footer.services')}</a></li>
              <li><a href={articlesIndexPath(lang)} className="hover:text-[#38BDF8] transition-colors">{t('nav.articles')}</a></li>
              <li><a href={faqPath(lang)} className="hover:text-[#38BDF8] transition-colors">{t('footer.faq')}</a></li>
              <li><a href={contactPath(lang)} className="hover:text-[#38BDF8] transition-colors">{t('footer.contact')}</a></li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-header text-sm font-bold text-white border-b border-[#0369A1] pb-2 inline-block">{t('footer.info')}</h4>
            <div className="font-sans space-y-2.5 text-xs text-slate-400 font-light">
              <div className="flex items-center gap-2 flex-wrap" dir="ltr">
                <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>{t('footer.landlines')}</span>
                <a href={`tel:${clinic.phone1}`} onClick={() => trackPhoneClick('footer', clinic.phone1)} className="font-mono text-white hover:text-[#38BDF8] transition-colors">{clinic.phone1Display}</a>
                <span>-</span>
                <a href={`tel:${clinic.phone2}`} onClick={() => trackPhoneClick('footer', clinic.phone2)} className="font-mono text-white hover:text-[#38BDF8] transition-colors">{clinic.phone2Display}</a>
              </div>
              <div className="flex items-center gap-2 flex-wrap" dir="ltr">
                <Phone className="w-3.5 h-3.5 text-[#0369A1]" />
                <span>{t('footer.mobiles')}</span>
                <a href={`tel:${clinic.mobile1}`} onClick={() => trackPhoneClick('footer', clinic.mobile1)} className="font-mono text-white hover:text-[#38BDF8] transition-colors">{clinic.mobile1Display}</a>
                <span>-</span>
                <a href={`tel:${clinic.mobile2}`} onClick={() => trackPhoneClick('footer', clinic.mobile2)} className="font-mono text-white hover:text-[#38BDF8] transition-colors">{clinic.mobile2Display}</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#38BDF8] flex-shrink-0 mt-0.5" />
                <span>{clinic.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{clinic.workingHours}</span>
              </div>
            </div>
            <div className="pt-2">
              <button
                onClick={() => { trackBookingOpen('footer'); onOpenBooking(); }}
                className="font-header w-full py-2.5 px-4 rounded-xl bg-[#0C4A6E] hover:bg-[#0369A1] text-white text-xs font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>{t('footer.book')}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-start font-light font-sans">
          <div>{t('footer.rights', { name: clinic.name })}</div>
          <div className="text-slate-500 text-[11px]">
            {content.doctors.map((d) => `${d.name} • ${d.medicalCode}`).join('  •  ')}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
