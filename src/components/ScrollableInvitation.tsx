import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  Bus,
  Calendar,
  Check,
  Clock,
  Copy,
  Download,
  MapPin,
  MessageCircle,
  Navigation,
  RotateCcw,
  Share2,
  TrainFront,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { shehnaiPlayer } from '../audio/shehnaiPlayer';
import { INVITATION_DATA } from '../data/invitationData';
import {
  AlponaCorner,
  AlponaMandala,
  BonediArchBackdrop,
  BoronKuloMotif,
  BorToporMotif,
  BouMukutMotif,
  MangalPradip,
  OrnamentalDivider,
  PaanSupariMotif,
  ShankhaPalaMotif,
  ToporWeddingCrest,
  ZariBorderStrip,
} from './BengaliMotifs';

interface ScrollableInvitationProps {
  onReplayEnvelope: () => void;
}

const RevealBlock: React.FC<{
  children: React.ReactNode;
  className?: string;
  id?: string;
  initialVisible?: boolean;
}> = ({ children, className = '', id, initialVisible = false }) => {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(
    () => initialVisible || typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || initialVisible || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [initialVisible]);

  return (
    <section
      id={id}
      ref={ref}
      className={`reveal-on-scroll ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </section>
  );
};

export const ScrollableInvitation: React.FC<ScrollableInvitationProps> = ({
  onReplayEnvelope,
}) => {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [isMuted, setIsMuted] = useState(() => shehnaiPlayer.getIsMuted());
  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleToggleShehnai = () => {
    const nextMuted = shehnaiPlayer.toggleMute();
    setIsMuted(nextMuted);
  };

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const response = await fetch(INVITATION_DATA.actions.pdfPublicPath);
      if (!response.ok) {
        throw new Error('PDF fetch failed');
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = INVITATION_DATA.actions.pdfFileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    } catch {
      window.print();
    } finally {
      setDownloading(false);
    }
  };

  const getShareText = () => {
    const url = window.location.href.split('?')[0];
    return `শ্রীশ্রী প্রজাপতয়ে নমঃ\n${INVITATION_DATA.title} — অনির্বাণ ও পাপিয়া\nতারিখ : ২৫শে ফেব্রুয়ারি, ২০২৭ (সান্ধ্যকাল)\nস্থান : ভোরের আলো ব্যাঙ্কুয়েট, উত্তরপাড়া\n\nসম্পূর্ণ নিমন্ত্রণপত্র দেখুন:\n${url}`;
  };

  const handleWhatsAppShare = () => {
    const encoded = encodeURIComponent(getShareText());
    window.open(`https://wa.me/?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  const handleNativeShare = async () => {
    if (!navigator.share) return;
    try {
      await navigator.share({
        title: `${INVITATION_DATA.title} — অনির্বাণ ও পাপিয়া`,
        text: 'শ্রীশ্রী প্রজাপতয়ে নমঃ — অনির্বাণ রায় ও পাপিয়া দাস-এর বধূবরণ ও প্রীতিভোজের সাদর আমন্ত্রণ।',
        url: window.location.href.split('?')[0],
      });
    } catch {
      // User cancelled share sheet
    }
  };

  const handleCopyLink = async () => {
    const url = window.location.href.split('?')[0];
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      input.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const directionIcon = (id: 'bally' | 'uttarpara' | 'bus') => {
    if (id === 'bus') return <Bus className="w-5 h-5 text-[#741227] shrink-0" />;
    return <TrainFront className="w-5 h-5 text-[#741227] shrink-0" />;
  };

  return (
    <div className="no-print animate-unfold relative min-h-dvh w-full bg-cream-zari-silk py-5 px-3 sm:py-10 sm:px-6 lg:px-8 overflow-x-hidden">
      {/* Ambient Royal Arch Backdrop */}
      <div
        className="pointer-events-none fixed inset-0 flex items-start justify-center opacity-45"
        aria-hidden="true"
      >
        <BonediArchBackdrop className="w-[1160px] max-w-[140vw] h-[820px] text-[#9A6F21]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl space-y-10 sm:space-y-14">
        {/* ============================================================
            PAGE 1 — COMPLETE BENGALI INVITATION (TWO-COLUMN COMPOSITION)
           ============================================================ */}
        <RevealBlock id="page-1-bengali" initialVisible>
          <article className="relative bg-ivory-paper text-[#2C1015] rounded-sm shadow-[0_28px_80px_-16px_rgba(92,11,28,0.28),0_0_0_1px_rgba(184,140,46,0.38)] border-[2.5px] border-[#C89F45] overflow-hidden">
            {/* Double Ornate Frame */}
            <div
              className="pointer-events-none absolute inset-2 sm:inset-3.5 border-[1.5px] border-[#C89F45]/80 rounded-sm"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#741227]/25 rounded-sm"
              aria-hidden="true"
            />
            <AlponaCorner
              position="tl"
              className="pointer-events-none absolute top-2.5 left-2.5 sm:top-4 sm:left-4 w-12 h-12 sm:w-18 sm:h-18 text-[#B88C2E]"
            />
            <AlponaCorner
              position="tr"
              className="pointer-events-none absolute top-2.5 right-2.5 sm:top-4 sm:right-4 w-12 h-12 sm:w-18 sm:h-18 text-[#B88C2E]"
            />
            <AlponaCorner
              position="bl"
              className="pointer-events-none absolute bottom-2.5 left-2.5 sm:bottom-4 sm:left-4 w-12 h-12 sm:w-18 sm:h-18 text-[#B88C2E]"
            />
            <AlponaCorner
              position="br"
              className="pointer-events-none absolute bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 w-12 h-12 sm:w-18 sm:h-18 text-[#B88C2E]"
            />

            {/* Top Ceremonial Maroon Banner */}
            <header className="relative overflow-hidden bg-gradient-to-b from-[#550A1B] via-[#660D21] to-[#4A0817] text-center px-6 pt-9 pb-8 sm:px-12 sm:pt-12 sm:pb-10 border-b-[3px] border-[#D4AF5A]">
              <ZariBorderStrip className="pointer-events-none absolute top-2 inset-x-4 h-4 text-[#E5C36C]/80" />
              <ZariBorderStrip className="pointer-events-none absolute bottom-2 inset-x-4 h-4 text-[#E5C36C]/80" />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15">
                <AlponaMandala className="w-72 h-72 sm:w-[400px] sm:h-[400px] text-[#E5C36C]" />
              </div>

              <div className="relative z-10 max-w-2xl mx-auto">
                <p className="text-gold-metallic text-xl sm:text-2xl font-semibold tracking-wide">
                  {INVITATION_DATA.invocation}
                </p>

                <div className="mt-3 flex items-center justify-center gap-3 sm:gap-6">
                  <BoronKuloMotif className="w-18 h-14 sm:w-24 sm:h-20 opacity-95" />
                  <ShankhaPalaMotif className="w-36 h-18 sm:w-48 sm:h-22" />
                  <PaanSupariMotif className="w-18 h-13 sm:w-24 sm:h-18 opacity-95" />
                </div>

                <h1 className="mt-2 text-gold-metallic text-3xl sm:text-4xl md:text-[42px] font-bold leading-snug tracking-wide">
                  {INVITATION_DATA.title}
                </h1>
              </div>
            </header>

            {/* Two-Column Bengali Body */}
            <div className="relative z-10 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* LEFT COLUMN — Invitation Letter & Closing */}
              <div className="lg:col-span-7 flex flex-col justify-between bg-cream-card rounded-sm border-[1.5px] border-[#C89F45]/80 p-6 sm:p-8">
                <div>
                  <ZariBorderStrip className="w-full h-3.5 text-[#C89F45]/65 mb-4" />

                  <h2 className="text-xl sm:text-2xl font-bold text-[#5C0B1C] mb-5">
                    {INVITATION_DATA.page1.greeting}
                  </h2>

                  <div className="space-y-4 text-[17px] sm:text-[18.5px] leading-[1.92] text-[#2C1015] text-justify sm:text-left">
                    {INVITATION_DATA.page1.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#C89F45]/55">
                  <OrnamentalDivider variant="maroon" className="w-56 mx-auto mb-5 opacity-80" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
                    <div className="zari-highlight-badge rounded-sm px-4 py-4">
                      <p className="text-sm font-semibold text-[#741227]">
                        {INVITATION_DATA.page1.closing.wellWisherLabel}
                      </p>
                      <p className="mt-1 text-xl font-bold text-[#4A0817]">
                        {INVITATION_DATA.page1.closing.wellWisherName}
                      </p>
                      <p className="mt-0.5 text-sm sm:text-base text-[#5C3A40]">
                        {INVITATION_DATA.page1.closing.wellWisherRelation}
                      </p>
                    </div>

                    <div className="zari-highlight-badge rounded-sm px-4 py-4 flex flex-col justify-center">
                      <p className="text-sm font-semibold text-[#741227]">
                        {INVITATION_DATA.page1.closing.hostsLabel}
                      </p>
                      <p className="mt-1 text-xl font-bold text-[#4A0817]">
                        {INVITATION_DATA.page1.closing.hostsName}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN — Ornamental Family Details Frame (নবদম্পতি) */}
              <aside className="lg:col-span-5 relative bg-cream-card rounded-sm border-2 border-[#C89F45] p-6 sm:p-7 flex flex-col justify-between">
                <div className="pointer-events-none absolute inset-1.5 border border-[#741227]/20 rounded-sm" />

                <div className="relative z-10">
                  <div className="text-center mb-5">
                    <div className="flex justify-center mb-1">
                      <ToporWeddingCrest className="w-36 h-16" />
                    </div>
                    <h2 className="text-2xl sm:text-[26px] font-bold text-[#5C0B1C]">
                      {INVITATION_DATA.page1.coupleSectionTitle}
                    </h2>
                    <OrnamentalDivider variant="maroon" className="w-40 mx-auto mt-1.5 opacity-80" />
                  </div>

                  {/* Groom Details */}
                  <div className="rounded-sm bg-[#FFF9EC]/80 border border-[#C89F45]/75 p-4 sm:p-5">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <BorToporMotif className="w-11 h-11" />
                      <div className="text-center">
                        <span className="inline-block text-xs font-bold text-[#741227] bg-[#F5E2B5] px-2.5 py-0.5 rounded-full border border-[#C89F45]/60">
                          {INVITATION_DATA.page1.groom.roleLabel}
                        </span>
                        <h3 className="mt-1 text-lg sm:text-xl font-bold text-[#4A0817]">
                          {INVITATION_DATA.page1.groom.name}
                        </h3>
                      </div>
                    </div>
                    <p className="text-center text-sm sm:text-base font-medium text-[#683B43] pb-3 mb-3 border-b border-[#C89F45]/45">
                      {INVITATION_DATA.page1.groom.residence}
                    </p>

                    <dl className="space-y-2 text-[15px] sm:text-base text-[#2C1015]">
                      {INVITATION_DATA.page1.groom.family.map((member, idx) => (
                        <div
                          key={idx}
                          className="flex items-baseline justify-between gap-2 border-b border-[#C89F45]/25 pb-1.5 last:border-b-0 last:pb-0"
                        >
                          <dt className="font-semibold text-[#6D1025] shrink-0">
                            {member.relation} —
                          </dt>
                          <dd className="text-right font-medium text-[#2C1015]">
                            {member.name}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="my-4">
                    <OrnamentalDivider className="w-36 mx-auto opacity-75" />
                  </div>

                  {/* Bride Details */}
                  <div className="rounded-sm bg-[#FFF9EC]/80 border border-[#C89F45]/75 p-4 sm:p-5">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <BouMukutMotif className="w-11 h-11" />
                      <div className="text-center">
                        <span className="inline-block text-xs font-bold text-[#741227] bg-[#F5E2B5] px-2.5 py-0.5 rounded-full border border-[#C89F45]/60">
                          {INVITATION_DATA.page1.bride.roleLabel}
                        </span>
                        <h3 className="mt-1 text-lg sm:text-xl font-bold text-[#4A0817]">
                          {INVITATION_DATA.page1.bride.name}
                        </h3>
                      </div>
                    </div>
                    <p className="text-center text-sm sm:text-base font-medium text-[#683B43] pb-3 mb-3 border-b border-[#C89F45]/45">
                      {INVITATION_DATA.page1.bride.residence}
                    </p>

                    <dl className="space-y-2 text-[15px] sm:text-base text-[#2C1015]">
                      {INVITATION_DATA.page1.bride.family.map((member, idx) => (
                        <div
                          key={idx}
                          className="flex items-baseline justify-between gap-2 border-b border-[#C89F45]/25 pb-1.5 last:border-b-0 last:pb-0"
                        >
                          <dt className="font-semibold text-[#6D1025] shrink-0">
                            {member.relation} —
                          </dt>
                          <dd className="text-right font-medium text-[#2C1015]">
                            {member.name}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div className="relative z-10 mt-5 flex justify-center">
                  <PaanSupariMotif className="w-18 h-12 opacity-90" />
                </div>
              </aside>
            </div>

            {/* Bengali Page 1 Footer Strip */}
            <div className="relative bg-gradient-to-b from-[#4E0817] to-[#36040F] text-center px-6 py-4 border-t-[2.5px] border-[#D4AF5A]">
              <p className="text-xs sm:text-sm text-[#F6E8C3]/90 tracking-wide">
                অনুষ্ঠানস্থল ও যাতায়াতের নির্দেশাবলীর জন্য নিচে দেখুন ↓
              </p>
            </div>
          </article>
        </RevealBlock>

        <OrnamentalDivider variant="maroon" className="w-64 sm:w-96 mx-auto opacity-85" />

        {/* ============================================================
            PAGE 2 — ENGLISH EVENT & TRAVEL INFORMATION
           ============================================================ */}
        <RevealBlock id="page-2-english">
          <article className="relative bg-ivory-paper text-[#2C1015] rounded-sm shadow-[0_28px_80px_-16px_rgba(92,11,28,0.28),0_0_0_1px_rgba(184,140,46,0.38)] border-[2.5px] border-[#C89F45] overflow-hidden">
            {/* Double Ornate Frame */}
            <div
              className="pointer-events-none absolute inset-2 sm:inset-3.5 border-[1.5px] border-[#C89F45]/80 rounded-sm"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#741227]/25 rounded-sm"
              aria-hidden="true"
            />
            <AlponaCorner
              position="tl"
              className="pointer-events-none absolute top-2.5 left-2.5 sm:top-4 sm:left-4 w-12 h-12 sm:w-18 sm:h-18 text-[#B88C2E]"
            />
            <AlponaCorner
              position="tr"
              className="pointer-events-none absolute top-2.5 right-2.5 sm:top-4 sm:right-4 w-12 h-12 sm:w-18 sm:h-18 text-[#B88C2E]"
            />
            <AlponaCorner
              position="bl"
              className="pointer-events-none absolute bottom-2.5 left-2.5 sm:bottom-4 sm:left-4 w-12 h-12 sm:w-18 sm:h-18 text-[#B88C2E]"
            />
            <AlponaCorner
              position="br"
              className="pointer-events-none absolute bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 w-12 h-12 sm:w-18 sm:h-18 text-[#B88C2E]"
            />

            {/* English Page Header */}
            <header className="relative overflow-hidden bg-gradient-to-b from-[#550A1B] via-[#660D21] to-[#4A0817] text-center px-6 pt-10 pb-9 sm:px-12 sm:pt-12 sm:pb-11 border-b-[3px] border-[#D4AF5A]">
              <ZariBorderStrip className="pointer-events-none absolute top-2 inset-x-4 h-4 text-[#E5C36C]/80" />
              <ZariBorderStrip className="pointer-events-none absolute bottom-2 inset-x-4 h-4 text-[#E5C36C]/80" />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15">
                <AlponaMandala className="w-72 h-72 sm:w-[380px] sm:h-[380px] text-[#E5C36C]" />
              </div>

              <div className="relative z-10 max-w-3xl mx-auto">
                <div className="flex justify-center mb-2">
                  <MangalPradip className="w-16 h-16" />
                </div>
                <h2 className="font-english-display text-gold-metallic text-2xl sm:text-3xl md:text-4xl font-bold tracking-[0.14em] leading-snug">
                  {INVITATION_DATA.page2.title}
                </h2>
                <OrnamentalDivider className="w-56 sm:w-72 mx-auto mt-3 opacity-90" />

                {/* Groom & Bride Names */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
                  <div className="rounded-sm bg-[#3A0511]/75 border border-[#D4AF5A]/60 px-5 py-3.5">
                    <p className="font-english-display text-xs tracking-[0.22em] text-[#E5C36C]">
                      {INVITATION_DATA.page2.groomLabel}
                    </p>
                    <p className="font-english-serif mt-1 text-2xl sm:text-[26px] font-bold text-[#FFF5D6]">
                      {INVITATION_DATA.page2.groomName}
                    </p>
                  </div>
                  <div className="rounded-sm bg-[#3A0511]/75 border border-[#D4AF5A]/60 px-5 py-3.5">
                    <p className="font-english-display text-xs tracking-[0.22em] text-[#E5C36C]">
                      {INVITATION_DATA.page2.brideLabel}
                    </p>
                    <p className="font-english-serif mt-1 text-2xl sm:text-[26px] font-bold text-[#FFF5D6]">
                      {INVITATION_DATA.page2.brideName}
                    </p>
                  </div>
                </div>
              </div>
            </header>

            {/* English Page Body */}
            <div className="relative z-10 px-6 py-10 sm:px-12 sm:py-12 md:px-16 space-y-10">
              {/* Dates & Venue Summary Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Wedding & Reception Dates */}
                <div className="bg-cream-card rounded-sm border-[1.5px] border-[#C89F45]/80 p-6 sm:p-7 flex flex-col justify-between space-y-5">
                  <div className="zari-highlight-badge rounded-sm p-4 text-center">
                    <div className="flex items-center justify-center gap-2 text-[#741227]">
                      <Calendar className="w-4 h-4" />
                      <span className="font-english-display text-xs tracking-[0.18em] font-bold">
                        {INVITATION_DATA.page2.weddingDateLabel}
                      </span>
                    </div>
                    <p className="font-english-serif mt-1.5 text-2xl font-bold text-[#4A0817]">
                      {INVITATION_DATA.page2.weddingDateValue}
                    </p>
                  </div>

                  <div className="zari-highlight-badge rounded-sm p-4 text-center">
                    <div className="flex items-center justify-center gap-2 text-[#741227]">
                      <Clock className="w-4 h-4" />
                      <span className="font-english-display text-xs tracking-[0.18em] font-bold">
                        {INVITATION_DATA.page2.receptionLabel}
                      </span>
                    </div>
                    <p className="font-english-serif mt-1.5 text-2xl font-bold text-[#4A0817]">
                      {INVITATION_DATA.page2.receptionDate}
                    </p>
                    <p className="font-english-serif text-lg font-semibold text-[#6D1025]">
                      {INVITATION_DATA.page2.receptionTime}
                    </p>
                  </div>
                </div>

                {/* Venue & Landmark */}
                <div className="bg-cream-card rounded-sm border-[1.5px] border-[#C89F45]/80 p-6 sm:p-7 flex flex-col justify-between text-center">
                  <div>
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#5C0B1C] text-[#F6E8C3] border border-[#D4AF5A] mb-3">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <p className="font-english-display text-xs tracking-[0.22em] font-bold text-[#741227]">
                      {INVITATION_DATA.page2.venueLabel}
                    </p>
                    <h3 className="font-english-serif mt-1.5 text-2xl sm:text-[28px] font-bold text-[#4A0817]">
                      {INVITATION_DATA.page2.venueName}
                    </h3>
                    <p className="font-english-serif mt-2 text-lg sm:text-xl font-medium text-[#3E1B22] leading-relaxed">
                      {INVITATION_DATA.page2.venueAddressLine1}
                      <br />
                      {INVITATION_DATA.page2.venueAddressLine2}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#C89F45]/55">
                    <p className="font-english-display text-xs tracking-[0.2em] font-bold text-[#741227]">
                      {INVITATION_DATA.page2.landmarkLabel}
                    </p>
                    <p className="font-english-serif mt-1 text-xl font-bold text-[#5C0B1C]">
                      {INVITATION_DATA.page2.landmarkValue}
                    </p>
                  </div>
                </div>
              </div>

              <OrnamentalDivider variant="maroon" className="w-56 sm:w-80 mx-auto opacity-85" />

              {/* Directions Section */}
              <div>
                <div className="text-center mb-6">
                  <div className="zari-highlight-badge inline-flex items-center justify-center w-10 h-10 rounded-full text-[#6D1025] mb-2">
                    <Navigation className="w-5 h-5" />
                  </div>
                  <h3 className="font-english-display text-xl sm:text-2xl font-bold tracking-[0.2em] text-[#5C0B1C]">
                    {INVITATION_DATA.page2.directionsTitle}
                  </h3>
                </div>

                <div className="space-y-4">
                  {INVITATION_DATA.page2.directions.map((dir) => (
                    <div
                      key={dir.id}
                      className="bg-cream-card rounded-sm border border-[#C89F45]/80 px-5 py-4 sm:px-7 sm:py-5 flex items-start gap-4"
                    >
                      <div className="zari-highlight-badge rounded-full p-2.5 mt-0.5">
                        {directionIcon(dir.id)}
                      </div>
                      <div>
                        <h4 className="font-english-serif text-lg sm:text-xl font-bold text-[#5C0B1C]">
                          {dir.heading}
                        </h4>
                        <p className="font-english-serif mt-0.5 text-lg sm:text-[19px] text-[#2C1015] leading-relaxed">
                          {dir.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 zari-highlight-badge rounded-sm border-l-4 border-l-[#741227] px-5 py-4 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#741227] shrink-0 mt-1" />
                  <p className="font-english-serif text-lg sm:text-[19px] text-[#3E1B22] leading-relaxed">
                    <strong className="font-english-display text-xs tracking-[0.14em] text-[#5C0B1C] mr-2">
                      {INVITATION_DATA.page2.venueIdentificationLabel}
                    </strong>
                    {INVITATION_DATA.page2.venueIdentificationText}
                  </p>
                </div>
              </div>

              {/* Action & Sharing Controls (Web Only) */}
              <div
                aria-label="নিমন্ত্রণপত্র ডাউনলোড ও শেয়ার"
                className="pt-6 border-t border-[#C89F45]/50 flex flex-col items-center gap-4"
              >
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={downloading}
                  className="gold-shimmer-btn w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-base sm:text-lg font-bold text-[#2C050D] shadow-[0_14px_30px_-8px_rgba(168,123,30,0.55)] border border-[#FFF2CC] cursor-pointer disabled:opacity-75"
                >
                  <Download className="w-5 h-5 shrink-0" />
                  <span>{INVITATION_DATA.actions.downloadPdf}</span>
                </button>

                <div className="flex flex-wrap items-center justify-center gap-3 w-full">
                  <button
                    type="button"
                    onClick={handleWhatsAppShare}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1C6B43] hover:bg-[#175938] text-white px-5 py-2.5 text-sm sm:text-base font-medium shadow-md transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{INVITATION_DATA.actions.whatsappLabel}</span>
                  </button>

                  {canNativeShare && (
                    <button
                      type="button"
                      onClick={handleNativeShare}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5C0B1C] hover:bg-[#490816] text-[#F6E8C3] border border-[#C89F45]/60 px-5 py-2.5 text-sm sm:text-base font-medium shadow-md transition-colors cursor-pointer"
                    >
                      <Share2 className="w-4 h-4 shrink-0" />
                      <span>{INVITATION_DATA.actions.shareLabel}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF4E6] hover:bg-[#EFE1C4] text-[#4A0817] border border-[#C89F45] px-5 py-2.5 text-sm sm:text-base font-medium shadow-sm transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#1C6B43] shrink-0" />
                        <span>{INVITATION_DATA.actions.copiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" />
                        <span>{INVITATION_DATA.actions.copyLinkLabel}</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onReplayEnvelope}
                  className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#6D3B44] hover:text-[#4A0817] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{INVITATION_DATA.actions.replayEnvelopeLabel}</span>
                </button>
              </div>
            </div>

            {/* Footer */}
            <footer className="relative bg-gradient-to-b from-[#4E0817] to-[#36040F] text-center px-6 pt-8 pb-7 border-t-[3px] border-[#D4AF5A]">
              <ZariBorderStrip className="pointer-events-none absolute top-2 inset-x-4 h-3.5 text-[#E5C36C]/75" />
              <div className="flex justify-center mb-2">
                <ShankhaPalaMotif className="w-32 h-14 opacity-90" />
              </div>
              <p className="font-english-serif text-base sm:text-lg text-[#FFF2CE] tracking-wide">
                With warm regards — Ray &amp; Das Families
              </p>
            </footer>
          </article>
        </RevealBlock>
      </div>

      {/* Floating Shehnai BGM Mute/Unmute Toggle */}
      <button
        type="button"
        onClick={handleToggleShehnai}
        aria-label={
          isMuted
            ? INVITATION_DATA.actions.shehnaiUnmuteLabel
            : INVITATION_DATA.actions.shehnaiMuteLabel
        }
        title={
          isMuted
            ? INVITATION_DATA.actions.shehnaiUnmuteLabel
            : INVITATION_DATA.actions.shehnaiMuteLabel
        }
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#3F0612]/90 hover:bg-[#5C0B1C] text-[#F6E8C3] border border-[#D4AF5A]/75 px-3.5 py-2.5 text-xs sm:text-sm font-medium shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-all duration-300 cursor-pointer hover:scale-105"
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4 text-[#E5C36C]" />
        ) : (
          <Volume2 className="w-4 h-4 text-[#E5C36C] animate-pulse" />
        )}
        <span>সানাই</span>
      </button>

      {/* Floating Back to Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={INVITATION_DATA.actions.backToTopLabel}
        title={INVITATION_DATA.actions.backToTopLabel}
        className={`fixed bottom-5 right-5 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#E5C36C] to-[#B28426] text-[#2C050D] border border-[#FFF2CC] shadow-[0_8px_24px_rgba(0,0,0,0.45)] flex items-center justify-center transition-all duration-300 cursor-pointer hover:scale-105 ${
          showTopBtn
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
};
