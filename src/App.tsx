/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Download,
  Menu,
  X,
} from 'lucide-react';
import {
  APP_BULLETS,
  BENEFITS_ITEMS,
  BLOG_POSTS,
  BlogPost,
  FAQ_ITEMS,
  GUIDE_STEPS,
} from './data/content';
import {
  AboutKiwiCollage,
  BlogLandscapeArt,
  HowToStartIcon,
  KiwiLogoMark,
  PaperDivider,
  WalkingPersonCollage,
} from './components/PaperCutArt';
import { AppShowcasePhones, TiltedAppPhone } from './components/PhoneMockups';
import { HeroVideoBackground } from './components/HeroVideoBackground';
import {
  AboutStoryModal,
  ApkDownloadModal,
  BlogReaderModal,
  ToastBanner,
} from './components/ModalsAndToast';
import {
  ContactFormValues,
  validateContactForm,
} from './utils/tritttLogic';

export default function App() {
  // Mobile menu
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Blog archive expansion & article reader modal
  const [showAllPosts, setShowAllPosts] = useState(false);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  // About modal
  const [aboutModalOpen, setAboutModalOpen] = useState(false);

  // FAQ accordion state
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  // APK download modal state
  const [apkModalOpen, setApkModalOpen] = useState(false);
  const [apkStatus, setApkStatus] = useState<'idle' | 'downloading' | 'complete'>('idle');
  const [apkProgress, setApkProgress] = useState(0);
  const downloadTimerRef = useRef<number | null>(null);

  // Contact form state
  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 5000);
  };

  useEffect(() => {
    return () => {
      if (downloadTimerRef.current) window.clearInterval(downloadTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const openApkModal = () => {
    setMobileMenuOpen(false);
    if (downloadTimerRef.current) {
      window.clearInterval(downloadTimerRef.current);
      downloadTimerRef.current = null;
    }
    setApkStatus('idle');
    setApkProgress(0);
    setApkModalOpen(true);
  };

  const closeApkModal = () => {
    if (downloadTimerRef.current) {
      window.clearInterval(downloadTimerRef.current);
      downloadTimerRef.current = null;
    }
    setApkModalOpen(false);
  };

  const handleStartApkDownload = () => {
    if (apkStatus === 'downloading') return;
    setApkStatus('downloading');
    setApkProgress(12);

    downloadTimerRef.current = window.setInterval(() => {
      setApkProgress((prev) => {
        const next = Math.min(100, prev + 22);
        if (next >= 100) {
          if (downloadTimerRef.current) {
            window.clearInterval(downloadTimerRef.current);
            downloadTimerRef.current = null;
          }
          setApkStatus('complete');
          showToast('Trittt v1.0 APK (12 MB) gatavs instalēšanai Android ierīcē.');
        }
        return next;
      });
    }, 180);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(formValues);
    if (!result.valid) {
      setFormErrors(result.errors);
      return;
    }

    setFormErrors({});
    setFormSubmitted(true);
    showToast('Ziņa saņemta. Paldies, sazināsimies tuvākajā laikā.');
  };

  const handleResetContact = () => {
    setFormValues({ name: '', email: '', message: '' });
    setFormErrors({});
    setFormSubmitted(false);
  };

  const visiblePosts = showAllPosts
    ? BLOG_POSTS
    : BLOG_POSTS.filter((post) => post.featured);

  return (
    <div id="top" className="min-h-screen bg-[#0E2B14] text-[#F4F9F5]">
      {/* 1. STICKY NAVIGATION BAR — Centered split layout */}
      <header className="sticky top-0 z-40 h-16 bg-[#0E2B14]/95 backdrop-blur-md border-b border-[#1B4E23]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Left 2 links (Desktop) */}
          <nav
            aria-label="Galvenā navigācija — kreisā puse"
            className="hidden md:flex items-center justify-end gap-8 pr-6 text-sm"
          >
            <a
              href="#aplikacija"
              className="font-michroma text-xs tracking-wider text-[#F4F9F5]/90 hover:text-[#16B84D] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              Aplikācija
            </a>
            <a
              href="#blogs"
              className="font-michroma text-xs tracking-wider text-[#F4F9F5]/90 hover:text-[#16B84D] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              Blogs
            </a>
          </nav>

          {/* Mobile left spacer to keep center brand locked in exact middle */}
          <div className="md:hidden" aria-hidden="true" />

          {/* Exact Center Brand: Iconic Trittt Kiwi SVG + TRITTT */}
          <a
            href="#top"
            className="flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 group"
            aria-label="Trittt sākums"
          >
            <span className="w-9 h-9 rounded-full bg-[#F7F9F8] border-2 border-[#8BD7A5] flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:-translate-y-0.5">
              <KiwiLogoMark className="w-6 h-6" />
            </span>
            <span className="font-michroma text-base sm:text-lg tracking-[0.18em] text-[#F4F9F5]">
              TRITTT
            </span>
          </a>

          {/* Right 2 links (Desktop) */}
          <nav
            aria-label="Galvenā navigācija — labā puse"
            className="hidden md:flex items-center justify-start gap-8 pl-6 text-sm"
          >
            <a
              href="#par-mums"
              className="font-michroma text-xs tracking-wider text-[#F4F9F5]/90 hover:text-[#16B84D] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              Par mums
            </a>
            <a
              href="#kontakti"
              className="font-michroma text-xs tracking-wider text-[#F4F9F5]/90 hover:text-[#16B84D] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              Kontakti
            </a>
          </nav>

          {/* Mobile Hamburger Trigger */}
          <div className="md:hidden flex justify-end">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Aizvērt izvēlni' : 'Atvērt izvēlni'}
              className="w-11 h-11 rounded-full flex items-center justify-center text-[#F4F9F5] hover:bg-[#1B4E23] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobilā navigācija"
            className="md:hidden bg-[#0E2B14] border-b border-[#1B4E23] px-6 py-5 space-y-1 shadow-2xl"
          >
            {[
              { href: '#aplikacija', label: 'Aplikācija' },
              { href: '#blogs', label: 'Blogs' },
              { href: '#par-mums', label: 'Par mums' },
              { href: '#kontakti', label: 'Kontakti' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 font-michroma text-sm tracking-wider text-[#F4F9F5] hover:text-[#16B84D] border-b border-[#1B4E23]/70 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <button
                type="button"
                onClick={openApkModal}
                className="w-full bg-[#16B84D] hover:bg-[#129E41] text-[#081F0D] font-semibold py-3 px-5 rounded-full text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Lejupielādēt APK</span>
              </button>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* 2. HERO SECTION — Ambient walking video (trails, sea, city) + Trittt mountain horizon */}
        <HeroVideoBackground>
          <h1 className="font-michroma text-5xl sm:text-7xl lg:text-8xl tracking-tight text-[#F4F9F5] [text-wrap:balance]">
            Ejam.
          </h1>

          <p className="mt-6 max-w-xl mx-auto text-base sm:text-lg text-[#E7F1EA]/92 leading-relaxed tracking-[0.01em]">
            Kluss Android soļu skaitītājs ikdienas pastaigām. Bez abonementiem, bez
            reklāmām un bez digitālā trokšņa — tikai tavi soļi un skaidrs mērķis.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={openApkModal}
              className="w-full sm:w-auto bg-[#16B84D] hover:bg-[#129E41] text-[#081F0D] font-semibold px-9 py-3.5 rounded-full text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 flex items-center justify-center gap-2.5 shadow-lg"
            >
              <Download className="w-4 h-4" />
              <span>Lejupielādēt APK</span>
            </button>

            <a
              href="#blogs"
              className="w-full sm:w-auto border border-[#E7F1EA]/55 hover:border-[#16B84D] hover:text-[#8BD7A5] text-[#F4F9F5] font-medium px-9 py-3.5 rounded-full text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 text-center"
            >
              Lasīt blogu
            </a>
          </div>
        </HeroVideoBackground>

        {/* 3. BENEFITS STRIP — Compact 4-column horizontal accent bar (#1B4E23) */}
        <section
          aria-label="Galvenās iespējas"
          className="bg-[#1B4E23] border-y border-[#8BD7A5]/20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-y-2.5 gap-x-2 text-center">
              {BENEFITS_ITEMS.map((benefit, index) => (
                <li
                  key={benefit}
                  className={`flex items-center justify-center text-xs sm:text-sm font-medium text-[#F4F9F5] tracking-[0.01em] px-3 sm:px-4 py-1.5 ${
                    index > 0 ? 'lg:border-l lg:border-[#8BD7A5]/25' : ''
                  }`}
                >
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. HOW TO START ("Kā sākt" — Airy Mint-Paper Canvas matching Trittt App UI) */}
        <section
          id="ka-sakt"
          className="bg-[#E7F1EA] text-[#142218] py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-14">
              <h2 className="font-michroma text-2xl sm:text-4xl text-[#142218] [text-wrap:balance]">
                Kā sākt
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#1B4E23] leading-relaxed">
                Ilgtspējīga ikdienas pastaigu rutīna pakāpeniskam un noturīgam tauku
                zudumam — bez pārslodzes un sarežģītām sistēmām.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {GUIDE_STEPS.map((step) => (
                <article
                  key={step.id}
                  className="trittt-card rounded-3xl p-7 sm:p-8 flex flex-col sm:flex-row items-start gap-5"
                >
                  <HowToStartIcon type={step.id} />
                  <div>
                    <h3 className="font-michroma text-base sm:text-lg text-[#142218] leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#304D37] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. BLOG SECTION ("Blogs" — 3 Newest Posts in alternating zig-zag layout) */}
        <section
          id="blogs"
          className="bg-[#F4F9F5] text-[#142218] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1B4E23]/10"
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-14">
              <h2 className="font-michroma text-2xl sm:text-4xl text-[#142218]">
                Blogs
              </h2>
              <p className="mt-4 text-base text-[#1B4E23] leading-relaxed">
                Piezīmes par staigāšanu, ķermeņa kompozīciju un mierīgu attieksmi pret
                tehnoloģijām.
              </p>
            </div>

            <div className="space-y-14 sm:space-y-20">
              {visiblePosts.map((post, index) => {
                const illustrationOnLeft = index % 2 === 0;
                return (
                  <article
                    key={post.id}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                  >
                    {/* Paper-cut landscape illustration */}
                    <div
                      className={`lg:col-span-6 ${
                        illustrationOnLeft ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActivePost(post)}
                        aria-label={`Lasīt rakstu: ${post.title}`}
                        className="block w-full text-left group focus-visible:outline-2 rounded-2xl"
                      >
                        <div className="transition-transform duration-200 group-hover:-translate-y-1">
                          <BlogLandscapeArt variant={post.artVariant} title={post.title} />
                        </div>
                      </button>
                    </div>

                    {/* Title + Date + Excerpt */}
                    <div
                      className={`lg:col-span-6 ${
                        illustrationOnLeft ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs font-medium text-[#4E6B55]">
                        <time>{post.date}</time>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="mt-3 font-michroma text-xl sm:text-2xl text-[#142218] leading-snug [text-wrap:balance]">
                        <button
                          type="button"
                          onClick={() => setActivePost(post)}
                          className="text-left hover:text-[#1B4E23] transition-colors"
                        >
                          {post.title}
                        </button>
                      </h3>

                      <p className="mt-4 text-base text-[#304D37] leading-relaxed">
                        {post.excerpt}
                      </p>

                      <button
                        type="button"
                        onClick={() => setActivePost(post)}
                        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#14531B] hover:text-[#16B84D] transition-colors group"
                      >
                        <span>Lasīt rakstu</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom-right aligned link/button below 3rd post */}
            <div className="mt-14 pt-6 border-t border-[#1B4E23]/12 flex justify-end">
              <button
                type="button"
                onClick={() => setShowAllPosts((prev) => !prev)}
                className="font-michroma text-sm text-[#142218] hover:text-[#16B84D] transition-colors inline-flex items-center gap-2 whitespace-nowrap py-2"
              >
                <span>{showAllPosts ? 'Rādīt jaunākos 3 rakstus' : 'Vairāk rakstu →'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Layered mountain transition from Light to Dark */}
        <PaperDivider from="light" to="dark" />

        {/* 6. APP DESCRIPTION & TILTED PHONE MOCKUP ("Aplikācija") */}
        <section
          id="aplikacija"
          className="bg-[#0E2B14] text-[#F4F9F5] py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left column: Description & Bullets */}
            <div className="lg:col-span-7">
              <h2 className="font-michroma text-2xl sm:text-4xl text-[#F4F9F5] leading-tight [text-wrap:balance]">
                Aplikācija, kas netraucē iet
              </h2>

              <p className="mt-5 text-base sm:text-lg text-[#B8D2BF] leading-relaxed max-w-xl">
                Trittt apvieno tikai tos rīkus, kuri patiešām palīdz uzturēt ikdienas
                pastaigu disciplīnu un izmērīt rezultātu. Gaišs, mierīgs ekrāns bez
                sociālajām lentām, bez uzmācīgiem atgādinājumiem un bez datu nosūtīšanas
                ārpus tava tālruņa.
              </p>

              <ul className="mt-8 space-y-4">
                {APP_BULLETS.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3.5">
                    <span className="w-6 h-6 rounded-full border-2 border-[#16B84D] bg-[#16B84D]/15 text-[#8BD7A5] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm sm:text-base text-[#F4F9F5]/92 leading-relaxed">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column: Sleek Tilted Phone Mockup with Real Trittt App Screenshot */}
            <div className="lg:col-span-5">
              <TiltedAppPhone />
            </div>
          </div>
        </section>

        {/* 7. APP SCREENSHOTS SHOWCASE & DOWNLOAD */}
        <section
          aria-label="Lietotnes ekrānuzņēmumi un lejupielāde"
          className="bg-[#0E2B14] text-[#F4F9F5] pt-8 pb-24 px-4 sm:px-6 lg:px-8 border-t border-[#1B4E23]/80"
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-xl mx-auto mb-14 pt-12">
              <h2 className="font-michroma text-2xl sm:text-3xl text-[#F4F9F5]">
                Ieskats lietotnē
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#B8D2BF]">
                Trīs galvenie skati vienotā Trittt dizainā — no ikdienas soļu apļiem līdz
                gadu vēsturei un ķermeņa mērījumiem.
              </p>
            </div>

            <AppShowcasePhones />

            {/* Centered Download CTA + Version/Size Info */}
            <div className="mt-16 text-center">
              <button
                type="button"
                onClick={openApkModal}
                className="bg-[#16B84D] hover:bg-[#129E41] text-[#081F0D] font-semibold px-10 py-4 rounded-full text-base transition-colors whitespace-nowrap inline-flex items-center justify-center gap-2.5 shadow-xl"
              >
                <Download className="w-5 h-5" />
                <span>Lejupielādēt APK</span>
              </button>
              <p className="mt-3.5 text-xs sm:text-sm text-[#A7C4AE] tabular-nums">
                Android 8.0+ · v1.0 · ~12 MB
              </p>
            </div>
          </div>
        </section>

        {/* Layered mountain transition from Dark to Mint Paper */}
        <PaperDivider from="dark" to="mint" />

        {/* 8. ABOUT TRITTT ("Par Trittt") */}
        <section
          id="par-mums"
          className="bg-[#E7F1EA] text-[#142218] py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Large layered paper-cut collage SVG illustration of the exact Trittt Kiwi bird */}
            <div className="lg:col-span-6">
              <AboutKiwiCollage />
            </div>

            {/* Right: Story behind Trittt + Bottom-right "Vairāk..." button */}
            <div className="lg:col-span-6 flex flex-col">
              <h2 className="font-michroma text-2xl sm:text-4xl text-[#142218]">
                Par Trittt
              </h2>

              <div className="mt-6 space-y-4 text-base text-[#1B4E23] leading-relaxed">
                <p>
                  Trittt ir neatkarīgi radīts projekts cilvēkiem, kuri novērtē reālismu,
                  disciplīnu un personīgo autonomiju. Bez skaļiem solījumiem par ātrām
                  pārvērtībām un bez mēģinājumiem pārdot vēl vienu abonementu.
                </p>
                <p>
                  Tāpat kā kivi putns mierīgi un neatlaidīgi pārvietojas pa meža zemi, arī
                  noturīgas pārmaiņas rodas no vienkāršas ikdienas darbības. Vienkārši
                  iziet ārā un nospert nākamo soli.
                </p>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setAboutModalOpen(true)}
                  className="border-2 border-[#16B84D] bg-[#F8FBF9] hover:bg-[#16B84D] hover:text-[#FFFFFF] text-[#14531B] font-michroma text-xs tracking-wider px-7 py-3 rounded-full transition-colors whitespace-nowrap"
                >
                  Vairāk...
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ SECTION ("BUJ" — 5 Questions interactive accordion) */}
        <section
          id="buj"
          className="bg-[#F4F9F5] text-[#142218] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1B4E23]/10"
        >
          <div className="max-w-3xl mx-auto">
            <div className="mb-12">
              <h2 className="font-michroma text-2xl sm:text-4xl text-[#142218]">
                BUJ
              </h2>
              <p className="mt-3 text-base text-[#1B4E23]">
                Biežāk uzdotie jautājumi par Trittt uzstādīšanu, baterijas patēriņu un
                datu privātumu.
              </p>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                const panelId = `faq-panel-${item.id}`;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'bg-[#FFFFFF] border-[#16B84D]/55 shadow-xs'
                        : 'bg-[#F9FCF9] border-[#1B4E23]/12 hover:border-[#16B84D]/35'
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 text-base sm:text-lg font-semibold text-[#142218] hover:text-[#14531B] transition-colors"
                      >
                        <span>{item.question}</span>
                        <span
                          className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'border-[#16B84D] bg-[#16B84D] text-white'
                              : 'border-[#1B4E23]/25 text-[#1B4E23]'
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        className="px-6 pb-6 pr-12 text-sm sm:text-base text-[#304D37] leading-relaxed"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. CONTACT SECTION ("Kontakti") */}
        <section
          id="kontakti"
          className="bg-[#E7F1EA] text-[#142218] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1B4E23]/10"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Clean Minimal Contact Form */}
            <div className="lg:col-span-6">
              <h2 className="font-michroma text-2xl sm:text-4xl text-[#142218]">
                Kontakti
              </h2>
              <p className="mt-3 text-base text-[#1B4E23] leading-relaxed">
                Jautājums par APK instalēšanu, ideja uzlabojumam vai vienkārši atsauksme?
                Uzraksti mums.
              </p>

              {formSubmitted ? (
                <div className="mt-8 rounded-3xl bg-[#F9FCF9] border-2 border-[#16B84D] p-7 trittt-card">
                  <div className="flex items-center gap-3.5 text-[#14531B]">
                    <span className="w-10 h-10 rounded-full border-2 border-[#16B84D] bg-[#E7F1EA] text-[#16B84D] flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-michroma text-base text-[#142218]">
                        Ziņa nosūtīta
                      </h3>
                      <p className="text-sm text-[#304D37] mt-0.5">
                        Paldies, {formValues.name.trim()}. Atbildēsim uz {formValues.email.trim()}.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetContact}
                    className="mt-5 text-sm font-semibold text-[#14531B] hover:text-[#16B84D] underline underline-offset-4"
                  >
                    Nosūtīt vēl vienu ziņu
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className="mt-8 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#142218] mb-1.5"
                    >
                      Vārds
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formValues.name}
                      onChange={(e) => {
                        setFormValues((prev) => ({ ...prev, name: e.target.value }));
                        if (formErrors.name) {
                          setFormErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Tavs vārds"
                      aria-invalid={Boolean(formErrors.name)}
                      className="w-full rounded-2xl bg-[#FFFFFF] border border-[#1B4E23]/20 px-4 py-3 text-base text-[#142218] placeholder:text-[#4E6B55]/60 focus:border-[#16B84D] transition-colors"
                    />
                    {formErrors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#991B1B]">
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#142218] mb-1.5"
                    >
                      E-pasts
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formValues.email}
                      onChange={(e) => {
                        setFormValues((prev) => ({ ...prev, email: e.target.value }));
                        if (formErrors.email) {
                          setFormErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="vards@piemers.lv"
                      aria-invalid={Boolean(formErrors.email)}
                      className="w-full rounded-2xl bg-[#FFFFFF] border border-[#1B4E23]/20 px-4 py-3 text-base text-[#142218] placeholder:text-[#4E6B55]/60 focus:border-[#16B84D] transition-colors"
                    />
                    {formErrors.email && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#991B1B]">
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#142218] mb-1.5"
                    >
                      Ziņojums
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={formValues.message}
                      onChange={(e) => {
                        setFormValues((prev) => ({ ...prev, message: e.target.value }));
                        if (formErrors.message) {
                          setFormErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="Uzraksti savu jautājumu vai ieteikumu..."
                      aria-invalid={Boolean(formErrors.message)}
                      className="w-full rounded-2xl bg-[#FFFFFF] border border-[#1B4E23]/20 px-4 py-3 text-base text-[#142218] placeholder:text-[#4E6B55]/60 focus:border-[#16B84D] transition-colors resize-y"
                    />
                    {formErrors.message && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#991B1B]">
                        {formErrors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="bg-[#16B84D] hover:bg-[#129E41] text-[#081F0D] font-semibold px-9 py-3.5 rounded-full text-sm sm:text-base transition-colors whitespace-nowrap shadow-sm"
                  >
                    Nosūtīt ziņu
                  </button>
                </form>
              )}
            </div>

            {/* Right: Charming minimalist neo-naive paper-cut geometric illustration of a walking person */}
            <div className="lg:col-span-6">
              <WalkingPersonCollage />
            </div>
          </div>
        </section>

        {/* Mountain transition into Footer */}
        <PaperDivider from="mint" to="dark" />
      </main>

      {/* 11. FOOTER */}
      <footer className="bg-[#0E2B14] text-[#F4F9F5] border-t border-[#1B4E23]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Left: Kiwi SVG logo + Trittt + Ejam. + Copyright 2026 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#F7F9F8] border border-[#8BD7A5] flex items-center justify-center">
                <KiwiLogoMark className="w-5 h-5" />
              </span>
              <span className="font-michroma text-base tracking-[0.16em] text-[#F4F9F5]">
                TRITTT
              </span>
              <span className="text-[#8BD7A5]" aria-hidden="true">·</span>
              <span className="font-michroma text-sm text-[#16B84D]">Ejam.</span>
            </div>
            <p className="text-xs text-[#A7C4AE]">
              © 2026 Trittt. Pasīvs soļu skaitītājs Android ierīcēm.
            </p>
          </div>

          {/* Right: Navigation links + Direct APK download link */}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
            <a
              href="#aplikacija"
              className="text-[#A7C4AE] hover:text-[#F4F9F5] transition-colors whitespace-nowrap"
            >
              Aplikācija
            </a>
            <a
              href="#blogs"
              className="text-[#A7C4AE] hover:text-[#F4F9F5] transition-colors whitespace-nowrap"
            >
              Blogs
            </a>
            <a
              href="#par-mums"
              className="text-[#A7C4AE] hover:text-[#F4F9F5] transition-colors whitespace-nowrap"
            >
              Par mums
            </a>
            <a
              href="#kontakti"
              className="text-[#A7C4AE] hover:text-[#F4F9F5] transition-colors whitespace-nowrap"
            >
              Kontakti
            </a>
            <button
              type="button"
              onClick={openApkModal}
              className="text-[#16B84D] hover:text-[#8BD7A5] font-semibold transition-colors whitespace-nowrap"
            >
              Lejupielādēt APK
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Toast */}
      <ApkDownloadModal
        open={apkModalOpen}
        progress={apkProgress}
        status={apkStatus}
        onClose={closeApkModal}
        onStartDownload={handleStartApkDownload}
      />

      <BlogReaderModal post={activePost} onClose={() => setActivePost(null)} />

      <AboutStoryModal
        open={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
        onDownload={openApkModal}
      />

      <ToastBanner message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}
