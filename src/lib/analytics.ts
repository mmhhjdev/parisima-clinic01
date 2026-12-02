// رویدادهای نیت تماس و تبدیل برای GA4.
// باز شدن واتساپ یا تماس یا مودال نوبت، معادل ثبت موفق فرم نیستند و در نام‌های مجزا ثبت می‌شوند.
type GtagFn = (...args: unknown[]) => void;

export const trackEvent = (name: string, params: Record<string, string | number | undefined> = {}) => {
  if (typeof window === 'undefined') return;
  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  if (typeof gtag === 'function') gtag('event', name, params);
};

export const trackPhoneClick = (location: string, phone?: string) =>
  trackEvent('phone_click', { location, ...(phone ? { phone } : {}) });

export const trackWhatsAppClick = (location: string) =>
  trackEvent('whatsapp_click', { location });

export const trackBookingOpen = (location: string, serviceSlug?: string) =>
  trackEvent('booking_open', { location, ...(serviceSlug ? { service_slug: serviceSlug } : {}) });

// رویداد ثبت نهایی فرم نوبت (فقط هنگام ارسال موفق فرم واقعی فراخوانی شود)
export const trackAppointmentSubmit = (serviceSlug?: string) =>
  trackEvent('appointment_submit', { ...(serviceSlug ? { service_slug: serviceSlug } : {}) });
