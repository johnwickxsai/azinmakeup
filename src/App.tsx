import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EditorialImage } from './components/EditorialImage';
import { GallerySection } from './components/GallerySection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { ToastBanner } from './components/ToastBanner';
import { CONTENT, Language, STUDIO_CONFIG } from './data/studioContent';

function TikTokIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.5-1.46h1.6V4.45c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.9 1.42-3.9 4.02v2.15H7.8v3h2.56V21h3.14z" />
    </svg>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>('my');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const t = CONTENT[lang];
  const { contact, prices, images } = STUDIO_CONFIG;

  useEffect(() => {
    document.documentElement.lang = lang === 'my' ? 'my' : 'en';
  }, [lang]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const hasPhone = Boolean(contact.phoneHref.trim());
  const hasViber = Boolean(contact.viberNumber.trim());
  const hasFacebook = Boolean(contact.facebookUrl.trim());

  const phoneLink = hasPhone ? `tel:${contact.phoneHref}` : '#contact';
  const viberLink = hasViber
    ? `viber://chat?number=${encodeURIComponent(contact.viberNumber)}`
    : '#contact';

  const handleViberClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!hasViber) {
      e.preventDefault();
      showToast(t.toast.placeholderViber);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePhoneClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!hasPhone) {
      e.preventDefault();
      showToast(t.toast.placeholderPhone);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFacebookClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!hasFacebook) {
      e.preventDefault();
      showToast(t.toast.placeholderFacebook);
    }
  };

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
      };

  const mottoText = STUDIO_CONFIG.motto[lang];
  const isMottoPlaceholder = mottoText === '___';

  return (
    <div
      id="top"
      className={`min-h-screen bg-cream text-ink ${lang === 'my' ? 'lang-my' : ''}`}
    >
      <Navbar lang={lang} onChangeLang={setLang} />

      <main>
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-blush-soft/75 via-cream to-cream pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Copy Column */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-8"
            >
              <p className="text-xs sm:text-sm font-medium text-gold tracking-wide mb-4">
                {t.hero.kicker}
              </p>

              <h1 className="flex items-center gap-3.5 sm:gap-4 font-display-brand text-[clamp(2.15rem,5vw,4.1rem)] font-medium tracking-tight text-ink leading-[1.08]">
                <img
                  src={images.logo}
                  alt={`${STUDIO_CONFIG.brandName} logo`}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-white border border-gold-line/80 p-1 object-contain shrink-0"
                />
                <span>{STUDIO_CONFIG.brandName}</span>
              </h1>

              {/* Motto Slot */}
              <div className="mt-5 pt-5 border-t border-gold-line/80 max-w-lg">
                <p className="text-sm sm:text-base text-ink font-medium">
                  <span
                    className={
                      isMottoPlaceholder
                        ? 'text-ink-muted tracking-widest'
                        : 'italic font-display-brand text-lg sm:text-xl text-ink'
                    }
                  >
                    {mottoText}
                  </span>
                </p>
                <p className="mt-3 text-sm sm:text-base text-ink-muted font-[Georgia]">
                  {t.hero.subtitle}
                </p>
              </div>

              {/* Hero Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[46px] rounded-lg bg-rose hover:bg-rose-hover text-white text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-5 py-3.5 min-h-[46px] rounded-lg border border-gold-line hover:border-gold text-ink text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/50"
                >
                  {t.hero.secondaryCta}
                </a>
              </div>

              {/* Subtle Editorial Category Line */}
              <p className="mt-10 text-xs text-ink-muted tracking-wide">
                {t.hero.imageCaption}
              </p>
            </motion.div>

            {/* Hero Editorial Portrait Column */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col"
            >
              <div className="relative flex-1 aspect-[3/4] sm:aspect-[4/4] lg:aspect-auto lg:min-h-[540px] rounded-2xl overflow-hidden bg-cream-soft border border-gold-line/80">
                <EditorialImage
                  src={images.hero}
                  alt={t.hero.imageAlt}
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. SERVICES SECTION */}
        <section
          id="services"
          className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-blush-soft/65 border-t border-gold-line/60"
        >
          <div className="max-w-6xl mx-auto">
            <motion.div {...revealProps} className="max-w-2xl mb-10 sm:mb-14">
              <p className="text-xs sm:text-sm font-medium text-gold tracking-wide mb-2">
                {t.services.kicker}
              </p>
              <h2 className="font-display-brand text-3xl sm:text-4xl font-medium text-ink">
                {t.services.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink-muted">
                {t.services.subheading}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {t.services.items.map((service, index) => {
                const priceValue = prices[service.key][lang];
                return (
                  <motion.article
                    key={service.key}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                    className="flex flex-col justify-between bg-cream rounded-xl p-6 sm:p-8 border border-gold-line/80 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-gold-line/60">
                        <span className="font-display-brand text-lg text-gold tabular-nums">
                          {service.number}.
                        </span>
                        <span className="text-base sm:text-lg font-semibold text-ink tabular-nums whitespace-nowrap">
                          {priceValue} {service.priceUnit}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg sm:text-xl font-medium text-ink">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-sm sm:text-base text-ink-muted">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gold-line/50 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-ink-muted">
                        {service.details}
                      </span>
                      <a
                        href={viberLink}
                        onClick={handleViberClick}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-rose hover:text-rose-hover transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{t.services.bookAction}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. GALLERY SECTION (6 Photos Grid + Lightbox) */}
        <GallerySection lang={lang} />

        {/* 4. ABOUT SECTION */}
        <section
          id="about"
          className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-cream-soft/75 border-t border-gold-line/60"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              {...revealProps}
              className="lg:col-span-5 flex flex-col"
            >
              <div className="relative flex-1 aspect-[4/3] lg:aspect-auto lg:min-h-[440px] rounded-2xl overflow-hidden bg-cream border border-gold-line/80">
                <EditorialImage
                  src={images.about}
                  alt={t.about.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              {...revealProps}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <p className="text-xs sm:text-sm font-medium text-gold tracking-wide mb-2">
                {t.about.kicker}
              </p>
              <h2 className="font-display-brand text-3xl sm:text-4xl font-medium text-ink">
                {t.about.heading}
              </h2>

              <p className="mt-5 text-sm sm:text-base text-ink-muted max-w-2xl">
                {t.about.storyParagraph1}
              </p>
              <p className="mt-3.5 text-sm sm:text-base text-ink-muted max-w-2xl">
                {t.about.storyParagraph2}
              </p>
            </motion.div>
          </div>
        </section>

        {/* 5. REVIEWS SECTION (Customer Review Screenshots Grid) */}
        <ReviewsSection lang={lang} />

        {/* 6. CONTACT & DIRECT BOOKING SECTION (No Form) */}
        <section
          id="contact"
          className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-cream-soft/80 border-t border-gold-line/60"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contact Details List */}
            <motion.div {...revealProps} className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-medium text-gold tracking-wide mb-2">
                {t.contact.kicker}
              </p>
              <h2 className="font-display-brand text-3xl sm:text-4xl font-medium text-ink">
                {t.contact.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink-muted max-w-xl">
                {t.contact.subheading}
              </p>

              <dl className="mt-8 divide-y divide-gold-line/70 border-y border-gold-line/70">
                <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                  <dt className="flex items-center gap-2.5 text-sm text-ink-muted">
                    <Phone className="w-4 h-4 text-gold shrink-0" strokeWidth={1.6} />
                    <span>{t.contact.labels.phone}</span>
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-ink tabular-nums">
                    <a
                      href={phoneLink}
                      onClick={handlePhoneClick}
                      className="hover:text-rose transition-colors"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                  <dt className="flex items-center gap-2.5 text-sm text-ink-muted">
                    <MessageCircle
                      className="w-4 h-4 text-gold shrink-0"
                      strokeWidth={1.6}
                    />
                    <span>{t.contact.labels.viber}</span>
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-ink tabular-nums">
                    <a
                      href={viberLink}
                      onClick={handleViberClick}
                      className="hover:text-rose transition-colors"
                    >
                      {contact.viberDisplay}
                    </a>
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                  <dt className="flex items-center gap-2.5 text-sm text-ink-muted">
                    <MapPin className="w-4 h-4 text-gold shrink-0" strokeWidth={1.6} />
                    <span>{t.contact.labels.address}</span>
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-ink sm:text-right">
                    {contact.address[lang]}
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                  <dt className="flex items-center gap-2.5 text-sm text-ink-muted">
                    <Clock className="w-4 h-4 text-gold shrink-0" strokeWidth={1.6} />
                    <span>{t.contact.labels.hours}</span>
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-ink sm:text-right">
                    {contact.hours[lang]}
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                  <dt className="flex items-center gap-2.5 text-sm text-ink-muted">
                    <FacebookIcon className="w-4 h-4 text-gold shrink-0" />
                    <span>{t.contact.labels.facebook}</span>
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-ink sm:text-right">
                    <a
                      href={hasFacebook ? contact.facebookUrl : '#contact'}
                      target={hasFacebook ? '_blank' : undefined}
                      rel={hasFacebook ? 'noopener noreferrer' : undefined}
                      onClick={handleFacebookClick}
                      className="inline-flex items-center gap-1.5 hover:text-rose transition-colors"
                    >
                      <span>{contact.facebookDisplay}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-gold" />
                    </a>
                  </dd>
                </div>
              </dl>
            </motion.div>

            {/* Direct Booking Action Panel */}
            <motion.div
              {...revealProps}
              className="lg:col-span-5 bg-cream rounded-2xl p-6 sm:p-8 border border-gold-line/80"
            >
              <p className="font-display-brand text-2xl sm:text-3xl font-medium text-ink">
                {STUDIO_CONFIG.brandName}
              </p>
              <p className="mt-2.5 text-sm text-ink-muted">
                {t.contact.directNote}
              </p>

              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={viberLink}
                  onClick={handleViberClick}
                  className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-3.5 min-h-[48px] rounded-lg bg-rose hover:bg-rose-hover text-white text-sm font-medium transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                  <span>{t.contact.viberCta}</span>
                </a>

                <a
                  href={phoneLink}
                  onClick={handlePhoneClick}
                  className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-3.5 min-h-[48px] rounded-lg bg-cream hover:bg-blush-soft text-ink border border-gold-line hover:border-gold text-sm font-medium transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/50"
                >
                  <Phone className="w-4 h-4 text-rose shrink-0" strokeWidth={1.8} />
                  <span>{t.contact.callCta}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 7. TIKTOK SECTION */}
        <section
          id="tiktok"
          className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-cream border-t border-gold-line/60"
        >
          <motion.div
            {...revealProps}
            className="max-w-5xl mx-auto rounded-2xl bg-blush-soft/75 border border-blush-border px-6 py-10 sm:px-12 sm:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8"
          >
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-gold">
                <TikTokIcon className="w-4 h-4 text-ink" />
                <span>{t.tiktok.kicker}</span>
                <span aria-hidden="true">·</span>
                <span className="text-ink font-medium">{contact.tiktokHandle}</span>
              </div>

              <h2 className="mt-3 font-display-brand text-2xl sm:text-3xl font-medium text-ink">
                {t.tiktok.heading}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-ink-muted">
                {t.tiktok.description}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={contact.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[46px] rounded-lg bg-ink hover:bg-rose text-cream text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose focus-visible:ring-offset-2 focus-visible:ring-offset-blush-soft"
              >
                <TikTokIcon className="w-4 h-4 shrink-0" />
                <span>{t.tiktok.followCta}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="bg-cream border-t border-gold-line/70 pt-10 pb-24 md:pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display-brand text-2xl font-medium text-ink">
              {STUDIO_CONFIG.brandName}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-ink-muted">
              {t.footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-ink-muted">
            <a href="#services" className="hover:text-ink transition-colors">
              {t.nav.services}
            </a>
            <a href="#gallery" className="hover:text-ink transition-colors">
              {t.nav.gallery}
            </a>
            <a href="#about" className="hover:text-ink transition-colors">
              {t.nav.about}
            </a>
            <a href="#contact" className="hover:text-ink transition-colors">
              {t.nav.contact}
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-gold hover:text-ink transition-colors"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-gold-line/50 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <span>
            © {new Date().getFullYear()} {t.footer.rights}
          </span>
          <span>Create By SAI</span>
        </div>
      </footer>

      {/* STICKY MOBILE BOOKING BAR */}
      <div
        role="region"
        aria-label="Quick booking actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-cream/96 backdrop-blur-md border-t border-gold-line/80 px-3 py-2"
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
          <a
            href={viberLink}
            onClick={handleViberClick}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-lg bg-rose hover:bg-rose-hover text-white text-xs font-medium transition-colors whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span className="truncate">{t.stickyBar.viber}</span>
          </a>

          <a
            href={phoneLink}
            onClick={handlePhoneClick}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-lg bg-cream-soft hover:bg-blush-soft text-ink border border-gold-line text-xs font-medium transition-colors whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose"
          >
            <Phone className="w-4 h-4 text-rose shrink-0" strokeWidth={1.8} />
            <span className="truncate">{t.stickyBar.call}</span>
          </a>
        </div>
      </div>

      <ToastBanner
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
}
