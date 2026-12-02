import React, { useMemo, useState } from 'react';
import { Layers, Calendar, Check, Star, ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n/LanguageProvider';
import { brandAlt, servicePath, servicesPath } from '../i18n/config';
import { pageT } from '../i18n/pages';
import { assetUrl } from '../lib/assets';
import { trackBookingOpen } from '../lib/analytics';
import { Service, ServicePillar } from '../types';

interface ServicesSectionProps {
  onSelectServiceForBooking: (service: Service) => void;
}

type PillarFilter = 'all' | ServicePillar;

const PILLAR_TABS: { key: PillarFilter; labelKey: string }[] = [
  { key: 'all', labelKey: 'pillarAll' },
  { key: 'dermatology', labelKey: 'pillarDermatology' },
  { key: 'hair', labelKey: 'pillarHair' },
  { key: 'aesthetics', labelKey: 'pillarAesthetics' },
];

// فهرست خدمات با Schema در صفحات استاتیک هر زبان تولید می‌شود (scripts/generate-seo.ts)
export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForBooking }) => {
  const { t, content, lang } = useI18n();
  const [activePillar, setActivePillar] = useState<PillarFilter>('all');

  const filteredServices = useMemo(() => {
    if (activePillar === 'all') return content.services;
    if (activePillar === 'aesthetics') {
      return content.services.filter(
        (service) => service.pillar === 'aesthetics' || service.slug === 'prp' || service.slug === 'prf',
      );
    }
    return content.services.filter((service) => service.pillar === activePillar);
  }, [activePillar, content.services]);

  return (
    <section id="services" className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0369A1] mb-2">
            <Layers className="w-3.5 h-3.5 text-[#0369A1]" />
            <span className="font-header">{t('services.badge')}</span>
          </div>
          <h2 className="font-header text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight">{t('services.title')}</h2>
          <p className="font-sans text-sm text-slate-500 mt-2">{t('services.subtitle')}</p>
        </div>

        <div role="tablist" aria-label={t('services.title')} className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {PILLAR_TABS.map((tab) => {
            const isActive = activePillar === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePillar(tab.key)}
                className={`font-header px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer border ${
                  isActive
                    ? 'bg-[#0C4A6E] text-white border-[#0C4A6E]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#0369A1] hover:text-[#0369A1]'
                }`}
              >
                {pageT(lang, tab.labelKey)}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const detailHref = servicePath(lang, service.slug);
            return (
              <article key={service.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#0369A1] hover:shadow-lg transition-all flex flex-col justify-between">
                <div>
                  {service.image && (
                    <a href={detailHref} className="block relative h-52 w-full overflow-hidden bg-slate-900/5 border-b border-slate-100 flex items-center justify-center">
                      <img
                        src={assetUrl(service.image)}
                        alt={brandAlt(service.imageAlt || service.title)}
                        width={800}
                        height={500}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                        loading="lazy"
                      />
                      {service.popular && (
                        <div className="absolute top-3 start-3 bg-amber-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm flex items-center gap-1 z-10">
                          <Star className="w-3 h-3 fill-current" />
                          <span>{t('services.popular')}</span>
                        </div>
                      )}
                    </a>
                  )}

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-slate-100 text-[11px]">
                      <span className="font-header font-bold text-[#0369A1]">
                        {service.categoryLabel}
                      </span>
                      <span className="font-sans text-slate-500 font-medium truncate">{t('services.clinic')}</span>
                    </div>

                    <div className="mt-4">
                      <h3 className="font-header text-lg font-black text-[#0F172A] line-clamp-1">
                        <a href={detailHref} className="hover:text-[#0369A1] transition-colors">{service.title}</a>
                      </h3>
                      <p className="font-sans text-xs text-slate-600 mt-2 leading-relaxed line-clamp-2">{service.shortDescription}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                      {service.benefits?.slice(0, 3).map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-600 font-sans">
                          <Check className="w-3.5 h-3.5 text-[#0369A1] flex-shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 bg-[#F8FAFC] rounded-xl p-2.5 grid grid-cols-2 gap-2 text-center text-[11px] border border-slate-100 font-sans">
                      <div>
                        <span className="text-slate-400 block">{t('services.duration')}</span>
                        <strong className="text-slate-700 font-semibold">{service.duration}</strong>
                      </div>
                      <div className="border-s border-slate-200">
                        <span className="text-slate-400 block">{t('services.recovery')}</span>
                        <strong className="text-slate-700 font-semibold">{service.recoveryTime}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 space-y-2">
                  <a
                    href={detailHref}
                    className="font-header w-full py-2.5 px-3 rounded-xl text-xs font-bold text-[#0F172A] bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>{pageT(lang, 'viewService')}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 text-[#0369A1]" />
                  </a>
                  <button
                    type="button"
                    onClick={() => { trackBookingOpen('services_grid', service.slug); onSelectServiceForBooking(service); }}
                    className="group font-header w-full py-2.5 px-3 rounded-xl text-xs font-bold text-[#0C4A6E] bg-[#F0F9FF] hover:bg-[#0C4A6E] hover:text-white border border-[#BAE6FD] hover:border-[#0C4A6E] transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#0369A1] group-hover:text-white transition-colors" />
                    <span>{t('services.book')}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <a href={servicesPath(lang)} className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3 text-sm font-bold text-white hover:bg-[#0369A1] transition-colors font-header">
            <span>{pageT(lang, 'allServices')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
