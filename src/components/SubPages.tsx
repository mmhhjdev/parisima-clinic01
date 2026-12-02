import React from 'react';
import { Calendar, Clock, MapPin, Phone, ChevronLeft, Award, Check, AlertCircle, ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n/LanguageProvider';
import { assetUrl } from '../lib/assets';
import { trackBookingOpen, trackPhoneClick } from '../lib/analytics';
import { brandAlt, homePath, servicePath, servicesPath, articlePath, aboutPath, contactPath, faqPath, clinicMapsUrl } from '../i18n/config';
import { pageT } from '../i18n/pages';
import type { Article, Service, ServicePillar } from '../types';

const PILLARS: { key: ServicePillar; titleKey: string; descKey: string }[] = [
  { key: 'dermatology', titleKey: 'pillarDermatology', descKey: 'pillarDermatologyDesc' },
  { key: 'hair', titleKey: 'pillarHair', descKey: 'pillarHairDesc' },
  { key: 'aesthetics', titleKey: 'pillarAesthetics', descKey: 'pillarAestheticsDesc' },
];

// نوار مسیر (Breadcrumb) برای صفحات داخلی
const Crumbs: React.FC<{ items: { label: string; href?: string }[] }> = ({ items }) => (
  <nav aria-label="breadcrumb" className="text-xs sm:text-sm text-slate-500 mb-5 font-sans">
    <ol className="flex flex-wrap items-center gap-1.5">
      {items.map((it, i) => (
        <li key={i} className="flex items-center gap-1.5">
          {it.href ? <a href={it.href} className="hover:text-[#0369A1]">{it.label}</a> : <span className="text-slate-700">{it.label}</span>}
          {i < items.length - 1 && <ChevronLeft className="h-3 w-3 opacity-60 rtl:rotate-0 ltr:rotate-180" />}
        </li>
      ))}
    </ol>
  </nav>
);

const PageShell: React.FC<{ title: string; desc: string; crumbs: { label: string; href?: string }[]; children: React.ReactNode }> = ({ title, desc, crumbs, children }) => (
  <main className="flex-1 bg-[#FAF9F6]">
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
      <Crumbs items={crumbs} />
      <h1 className="font-header font-bold text-[#0F172A] text-2xl sm:text-3xl leading-snug mb-3">{title}</h1>
      <p className="font-sans text-sm sm:text-base text-slate-600 leading-loose max-w-3xl mb-10">{desc}</p>
      {children}
    </section>
  </main>
);

const BookButton: React.FC<{ onClick: () => void; label: string; location?: string }> = ({ onClick, label, location = 'subpage' }) => (
  <button type="button" onClick={() => { trackBookingOpen(location); onClick(); }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0C4A6E] hover:bg-[#0369A1] text-white px-6 py-3 text-sm font-semibold font-header transition-colors cursor-pointer whitespace-nowrap">
    <Calendar className="h-4 w-4" /> {label}
  </button>
);

export const ServicesIndexPage: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const { lang, content } = useI18n();
  const home = homePath(lang);
  return (
    <PageShell title={pageT(lang, 'servicesTitle')} desc={pageT(lang, 'servicesDesc')} crumbs={[{ label: pageT(lang, 'back'), href: home }, { label: pageT(lang, 'services') }]}>
      <nav aria-label={pageT(lang, 'services')} className="flex flex-wrap gap-2.5 mb-10">
        {PILLARS.map((pillar) => (
          <a
            key={pillar.key}
            href={`#${pillar.key}`}
            className="font-header rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] hover:border-[#0369A1] hover:text-[#0369A1] transition-colors whitespace-nowrap"
          >
            {pageT(lang, pillar.titleKey)}
          </a>
        ))}
      </nav>

      <div className="space-y-14">
        {PILLARS.map((pillar) => {
          const items = content.services.filter((s) => s.pillar === pillar.key);
          if (!items.length) return null;
          return (
            <section key={pillar.key} id={pillar.key} className="scroll-mt-24">
              <div className="border-b border-slate-200 pb-4 mb-6">
                <h2 className="font-header font-bold text-[#0F172A] text-xl sm:text-2xl">{pageT(lang, pillar.titleKey)}</h2>
                <p className="font-sans text-sm text-slate-600 mt-1.5 max-w-3xl leading-relaxed">{pageT(lang, pillar.descKey)}</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((s) => (
                  <a key={s.id} href={servicePath(lang, s.slug)} className="group flex flex-col rounded-2xl bg-white border border-slate-200 overflow-hidden hover:border-[#0369A1] hover:shadow-lg transition-all">
                    <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                      <img src={assetUrl(s.image)} alt={brandAlt(s.imageAlt || s.title)} loading="lazy" width={800} height={500} referrerPolicy="no-referrer" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <span className="text-[11px] font-semibold text-[#0369A1] font-header mb-1">{s.categoryLabel}</span>
                      <h3 className="font-header font-bold text-[#0F172A] text-base sm:text-lg mb-2 group-hover:text-[#0369A1] transition-colors">{s.title}</h3>
                      <p className="font-sans text-sm text-slate-600 leading-relaxed flex-1">{s.shortDescription}</p>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <div className="mt-12"><BookButton onClick={onOpenBooking} label={pageT(lang, 'bookNow')} location="services_index" /></div>
    </PageShell>
  );
};

export const ServicePage: React.FC<{ slug: string; onOpenBooking: () => void }> = ({ slug, onOpenBooking }) => {
  const { lang, content } = useI18n();
  const s = content.services.find((x) => x.slug === slug);
  const home = homePath(lang);
  if (!s) {
    return (
      <PageShell title={pageT(lang, 'notFoundTitle')} desc={pageT(lang, 'notFoundDesc')} crumbs={[{ label: pageT(lang, 'back'), href: home }, { label: pageT(lang, 'services'), href: servicesPath(lang) }]}>
        <div className="flex flex-wrap gap-3">
          <a href={servicesPath(lang)} className="inline-flex items-center gap-2 rounded-xl bg-[#0C4A6E] hover:bg-[#0369A1] text-white px-6 py-3 text-sm font-semibold font-header transition-colors">
            {pageT(lang, 'allServices')}
          </a>
          <a href={home} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:border-[#0369A1] text-[#0F172A] px-6 py-3 text-sm font-semibold font-header transition-colors">
            {pageT(lang, 'back')}
          </a>
        </div>
      </PageShell>
    );
  }

  const relatedArticles = (s.relatedArticleSlugs ?? [])
    .map((relSlug) => content.articles.find((a) => a.slug === relSlug))
    .filter((item): item is Article => Boolean(item));

  const relatedServices = (s.relatedServiceSlugs ?? [])
    .map((relSlug) => content.services.find((item) => item.slug === relSlug))
    .filter((item): item is Service => Boolean(item));

  return (
    <PageShell title={s.title} desc={s.shortDescription} crumbs={[{ label: pageT(lang, 'back'), href: home }, { label: pageT(lang, 'services'), href: servicesPath(lang) }, { label: s.title }]}>
      <div className="grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3 space-y-8">
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
            <img src={assetUrl(s.image)} alt={brandAlt(s.imageAlt || s.title)} width={1200} height={675} referrerPolicy="no-referrer" className="w-full h-auto object-cover" />
          </div>

          <section className="space-y-3">
            <div className="text-xs font-bold text-[#0369A1] font-header">{s.categoryLabel}</div>
            <h2 className="font-header font-bold text-lg sm:text-xl text-[#0F172A]">{pageT(lang, 'svcOverview')}</h2>
            <p className="font-sans text-sm sm:text-base text-slate-700 leading-loose">{s.fullDescription}</p>
            {s.intro && <p className="font-sans text-sm sm:text-base text-slate-600 leading-loose">{s.intro}</p>}
          </section>

          {s.subApplications && s.subApplications.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-header font-bold text-lg sm:text-xl text-[#0F172A]">{pageT(lang, 'svcApplications')}</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {s.subApplications.map((app) => (
                  <div key={app.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                    <h3 className="font-header font-bold text-base text-[#0C4A6E]">{app.title}</h3>
                    <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed">{app.summary}</p>
                    <ul className="space-y-1.5 font-sans text-xs sm:text-sm text-slate-700">
                      {app.points.map((pt, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-4 w-4 mt-0.5 shrink-0 text-[#0369A1]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {s.benefits?.length > 0 && (
            <section>
              <h2 className="font-header font-bold text-lg text-[#0F172A] mb-3">{pageT(lang, 'benefits')}</h2>
              <ul className="space-y-2 font-sans text-sm text-slate-700">
                {s.benefits.map((b, i) => (
                  <li key={i} className="flex gap-2"><Award className="h-4 w-4 mt-0.5 shrink-0 text-[#0369A1]" /><span>{b}</span></li>
                ))}
              </ul>
            </section>
          )}

          {s.advantages && s.advantages.length > 0 && (
            <section>
              <h2 className="font-header font-bold text-lg text-[#0F172A] mb-3">{pageT(lang, 'svcAdvantages')}</h2>
              <ul className="space-y-2 font-sans text-sm text-slate-700">
                {s.advantages.map((adv, i) => (
                  <li key={i} className="flex gap-2"><Check className="h-4 w-4 mt-0.5 shrink-0 text-[#0369A1]" /><span>{adv}</span></li>
                ))}
              </ul>
            </section>
          )}

          {(s.candidates?.length || s.needsMedicalEval?.length) && (
            <div className="grid sm:grid-cols-2 gap-5">
              {s.candidates && s.candidates.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h2 className="font-header font-bold text-base text-[#0F172A] mb-3">{pageT(lang, 'svcCandidates')}</h2>
                  <ul className="space-y-2 font-sans text-sm text-slate-700 leading-relaxed">
                    {s.candidates.map((item, i) => (
                      <li key={i} className="flex gap-2"><Check className="h-4 w-4 mt-1 shrink-0 text-[#0369A1]" /><span>{item}</span></li>
                    ))}
                  </ul>
                </section>
              )}
              {s.needsMedicalEval && s.needsMedicalEval.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h2 className="font-header font-bold text-base text-[#0F172A] mb-3">{pageT(lang, 'svcNeedsEval')}</h2>
                  <ul className="space-y-2 font-sans text-sm text-slate-700 leading-relaxed">
                    {s.needsMedicalEval.map((item, i) => (
                      <li key={i} className="flex gap-2"><AlertCircle className="h-4 w-4 mt-1 shrink-0 text-amber-600" /><span>{item}</span></li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          {s.steps && s.steps.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-header font-bold text-lg text-[#0F172A] mb-4">{pageT(lang, 'svcSteps')}</h2>
              <ol className="space-y-3 font-sans text-sm text-slate-700 leading-relaxed">
                {s.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="font-header text-xs font-bold text-[#0369A1] bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg w-6 h-6 shrink-0 flex items-center justify-center tabular-nums mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {(s.preCare?.length || s.postCare?.length) && (
            <div className="grid sm:grid-cols-2 gap-5">
              {s.preCare && s.preCare.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h2 className="font-header font-bold text-base text-[#0F172A] mb-3">{pageT(lang, 'svcPreCare')}</h2>
                  <ul className="list-disc ps-5 space-y-2 font-sans text-sm text-slate-700 leading-relaxed">
                    {s.preCare.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </section>
              )}
              {s.postCare && s.postCare.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h2 className="font-header font-bold text-base text-[#0F172A] mb-3">{pageT(lang, 'svcPostCare')}</h2>
                  <ul className="list-disc ps-5 space-y-2 font-sans text-sm text-slate-700 leading-relaxed">
                    {s.postCare.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </section>
              )}
            </div>
          )}

          {(s.limitations?.length || s.sideEffects?.length) && (
            <div className="space-y-5">
              {s.limitations && s.limitations.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h2 className="font-header font-bold text-base text-[#0F172A] mb-3">{pageT(lang, 'svcLimitations')}</h2>
                  <ul className="list-disc ps-5 space-y-2 font-sans text-sm text-slate-700 leading-relaxed">
                    {s.limitations.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </section>
              )}
              {s.sideEffects && s.sideEffects.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h2 className="font-header font-bold text-base text-[#0F172A] mb-3">{pageT(lang, 'svcSideEffects')}</h2>
                  <ul className="list-disc ps-5 space-y-2 font-sans text-sm text-slate-700 leading-relaxed">
                    {s.sideEffects.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </section>
              )}
            </div>
          )}

          {s.costFactors && (
            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="font-header font-bold text-base text-[#0F172A] mb-2">{pageT(lang, 'svcCostFactors')}</h2>
              <p className="font-sans text-sm text-slate-700 leading-loose">{s.costFactors}</p>
            </section>
          )}

          {s.faqs && s.faqs.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-header font-bold text-lg text-[#0F172A]">{pageT(lang, 'svcFaqs')}</h2>
              <div className="space-y-3">
                {s.faqs.map((f, idx) => (
                  <details key={idx} className="group rounded-2xl bg-white border border-slate-200 p-5 open:shadow-sm">
                    <summary className="cursor-pointer font-header font-semibold text-[#0F172A] text-sm sm:text-base list-none flex items-center justify-between gap-4">
                      <span>{f.question}</span>
                      <span className="text-[#0369A1] group-open:rotate-45 transition-transform text-xl leading-none shrink-0">+</span>
                    </summary>
                    <p className="font-sans text-sm text-slate-700 leading-loose mt-3">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 font-sans text-xs sm:text-sm text-slate-600 leading-relaxed">
            {pageT(lang, 'svcMedicalNote')}
          </div>

          {relatedArticles.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-header font-bold text-lg text-[#0F172A]">{pageT(lang, 'svcRelatedArticles')}</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {relatedArticles.map((art) => (
                  <a
                    key={art.id}
                    href={articlePath(lang, art.slug)}
                    className="group rounded-2xl border border-slate-200 bg-white p-4 hover:border-[#0369A1] transition-colors flex flex-col justify-between gap-2"
                  >
                    <div>
                      <span className="text-[11px] font-header font-semibold text-[#0369A1]">{art.category}</span>
                      <h3 className="font-header font-bold text-sm text-[#0F172A] mt-1 group-hover:text-[#0369A1] transition-colors leading-snug">{art.title}</h3>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-header font-semibold text-[#0369A1]">
                      <span>{pageT(lang, 'viewService').split(' ')[0]}</span>
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}

          {relatedServices.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-header font-bold text-lg text-[#0F172A]">{pageT(lang, 'svcRelatedServices')}</h2>
              <div className="flex flex-wrap gap-2.5">
                {relatedServices.map((rel) => (
                  <a
                    key={rel.id}
                    href={servicePath(lang, rel.slug)}
                    className="font-header rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] hover:border-[#0369A1] hover:text-[#0369A1] transition-colors"
                  >
                    {rel.title}
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4 font-sans text-sm lg:sticky lg:top-24">
            <div><div className="text-xs text-slate-500">{pageT(lang, 'duration')}</div><div className="font-semibold text-[#0F172A] mt-0.5">{s.duration}</div></div>
            <div><div className="text-xs text-slate-500">{pageT(lang, 'sessions')}</div><div className="font-semibold text-[#0F172A] mt-0.5">{s.sessions}</div></div>
            <div><div className="text-xs text-slate-500">{pageT(lang, 'recovery')}</div><div className="font-semibold text-[#0F172A] mt-0.5">{s.recoveryTime}</div></div>
            <div><div className="text-xs text-slate-500">{pageT(lang, 'doctor')}</div><a href={aboutPath(lang)} className="font-semibold text-[#0369A1] hover:underline inline-block mt-0.5">{s.doctorName}</a></div>
            <div className="pt-2">
              <BookButton onClick={onOpenBooking} label={pageT(lang, 'bookNow')} location={`service_${s.slug}`} />
            </div>
            <a href={servicesPath(lang)} className="block text-center text-sm text-[#0369A1] hover:underline font-header pt-2 border-t border-slate-100">{pageT(lang, 'allServices')}</a>
          </div>
        </aside>
      </div>
    </PageShell>
  );
};

export const AboutPage: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const { lang, content } = useI18n();
  return (
    <PageShell title={pageT(lang, 'aboutTitle')} desc={pageT(lang, 'aboutDesc')} crumbs={[{ label: pageT(lang, 'back'), href: homePath(lang) }, { label: pageT(lang, 'about') }]}>
      <div className="grid md:grid-cols-2 gap-6">
        {content.doctors.map((d) => (
          <article key={d.id} className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
            <h2 className="font-header font-bold text-lg text-[#0F172A]">{d.name}</h2>
            <p className="font-header text-sm text-[#0369A1]">{d.title}</p>
            <p className="font-sans text-sm text-slate-700 leading-loose">{d.bio}</p>
            <div className="font-sans text-xs text-slate-500">{d.medicalCode.includes(':') ? d.medicalCode : `${pageT(lang, 'medicalCode')}: ${d.medicalCode}`}</div>
            <div>
              <h3 className="font-header font-semibold text-sm text-[#0F172A] mb-1">{pageT(lang, 'specialties')}</h3>
              <ul className="list-disc ps-5 font-sans text-sm text-slate-700 space-y-1">{d.specialties.map((x, i) => <li key={i}>{x}</li>)}</ul>
            </div>
            <div className="font-sans text-xs text-slate-500 flex gap-1.5"><Clock className="h-3.5 w-3.5 mt-0.5" /> {d.schedule}</div>
          </article>
        ))}
      </div>
      <div className="mt-10"><BookButton onClick={onOpenBooking} label={pageT(lang, 'bookNow')} /></div>
    </PageShell>
  );
};

export const ContactPage: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const { lang, content } = useI18n();
  const c = content.clinic;
  const mapUrl = clinicMapsUrl(c.addressShort + ' ' + c.name);
  return (
    <PageShell title={pageT(lang, 'contactTitle')} desc={pageT(lang, 'contactDesc')} crumbs={[{ label: pageT(lang, 'back'), href: homePath(lang) }, { label: pageT(lang, 'contact') }]}>
      <div className="grid md:grid-cols-2 gap-6 font-sans text-sm">
        <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
          <div className="flex gap-3"><MapPin className="h-5 w-5 text-[#0369A1] shrink-0" /><div><div className="text-xs text-slate-500 mb-0.5">{pageT(lang, 'address')}</div><div className="text-[#0F172A]">{c.address}</div></div></div>
          <div className="flex gap-3"><Phone className="h-5 w-5 text-[#0369A1] shrink-0" /><div><div className="text-xs text-slate-500 mb-0.5">{pageT(lang, 'phone')}</div><div className="flex flex-wrap gap-3"><a href={`tel:${c.phone1}`} onClick={() => trackPhoneClick('contact_page', c.phone1)} className="text-[#0369A1] font-semibold" dir="ltr">{c.phone1Display}</a><a href={`tel:${c.mobile1}`} onClick={() => trackPhoneClick('contact_page', c.mobile1)} className="text-[#0369A1] font-semibold" dir="ltr">{c.mobile1Display}</a></div></div></div>
          <div className="flex gap-3"><Clock className="h-5 w-5 text-[#0369A1] shrink-0" /><div><div className="text-xs text-slate-500 mb-0.5">{pageT(lang, 'hours')}</div><div className="text-[#0F172A]">{c.workingHours}</div></div></div>
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#0369A1] font-semibold hover:underline"><MapPin className="h-4 w-4" />{pageT(lang, 'map')}</a>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-6">
          <p className="text-slate-600 leading-loose">{c.addressShort}</p>
          <BookButton onClick={onOpenBooking} label={pageT(lang, 'bookNow')} />
        </div>
      </div>
    </PageShell>
  );
};

export const FaqPage: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const { lang, content } = useI18n();
  return (
    <PageShell title={pageT(lang, 'faqTitle')} desc={pageT(lang, 'faqDesc')} crumbs={[{ label: pageT(lang, 'back'), href: homePath(lang) }, { label: pageT(lang, 'faq') }]}>
      <div className="space-y-4 max-w-3xl">
        {content.faqs.map((f) => (
          <details key={f.id} className="group rounded-2xl bg-white border border-slate-200 p-5 open:shadow-md">
            <summary className="cursor-pointer font-header font-semibold text-[#0F172A] text-base list-none flex items-center justify-between gap-4">
              <span>{f.question}</span>
              <span className="text-[#0369A1] group-open:rotate-45 transition-transform text-xl leading-none">+</span>
            </summary>
            <p className="font-sans text-sm text-slate-700 leading-loose mt-3">{f.answer}</p>
          </details>
        ))}
      </div>
      <div className="mt-10"><BookButton onClick={onOpenBooking} label={pageT(lang, 'bookNow')} /></div>
    </PageShell>
  );
};

export { homePath };
