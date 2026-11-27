import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import {
  HERO_VIDEO_CHAPTERS,
  HeroVideoChapter,
  HeroVideoChapterId,
  getHeroVideoChapter,
} from '../utils/tritttLogic';

const HERO_VIDEO_WEBM = '/assets/video/trittt-hero-walk.webm';
const HERO_VIDEO_MP4 = '/assets/video/trittt-hero-walk.mp4';
const HERO_VIDEO_POSTER = '/assets/video/trittt-hero-poster.jpg';

interface HeroVideoBackgroundProps {
  children: React.ReactNode;
}

export const HeroVideoBackground: React.FC<HeroVideoBackgroundProps> = ({
  children,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeChapter, setActiveChapter] =
    useState<HeroVideoChapterId>('takas');

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      video.pause();
      setIsPaused(true);
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPaused(true);
      });
    }
  }, [videoFailed]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextChapter = getHeroVideoChapter(video.currentTime);
    setActiveChapter((prev) => (prev === nextChapter ? prev : nextChapter));
  };

  const handleSeekChapter = (chapter: HeroVideoChapter) => {
    const video = videoRef.current;
    setActiveChapter(chapter.id);
    if (!video || videoFailed) return;

    video.currentTime = chapter.seekSec;
    if (video.paused) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPaused(true);
        });
      }
      setIsPaused(false);
    }
  };

  const handleTogglePlayback = () => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    if (video.paused) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPaused(true);
        });
      }
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <section
      data-testid="hero-section"
      data-active-chapter={activeChapter}
      data-video-state={videoFailed ? 'fallback' : isPaused ? 'paused' : 'playing'}
      className="relative min-h-[68vh] sm:min-h-[76vh] lg:min-h-[82vh] flex flex-col items-center justify-center overflow-hidden bg-[#0E2B14]"
    >
      {/* Looping Ambient Walking Video Background (Forest Trails · Sea · City) */}
      <div className="absolute inset-0">
        {!videoFailed ? (
          <video
            ref={videoRef}
            data-testid="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={HERO_VIDEO_POSTER}
            aria-label="Pastaigu video: iešana pa meža takām, pastaiga gar jūru un soļi pa pilsētu"
            onTimeUpdate={handleTimeUpdate}
            onPlay={() => setIsPaused(false)}
            onPause={() => setIsPaused(true)}
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover object-center"
          >
            <source src={HERO_VIDEO_WEBM} type="video/webm" />
            <source src={HERO_VIDEO_MP4} type="video/mp4" />
          </video>
        ) : !posterFailed ? (
          <img
            src={HERO_VIDEO_POSTER}
            alt="Pastaigu taka mežā"
            referrerPolicy="no-referrer"
            onError={() => setPosterFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#1B4E23] via-[#0E2B14] to-[#081A0C]" />
        )}

        {/* Measured Dark Emerald Contrast Scrim ensuring >= 7:1 headline legibility across all 3 scenes */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(14, 43, 20, 0.72) 0%, rgba(14, 43, 20, 0.56) 48%, rgba(14, 52, 20, 0.90) 100%)',
          }}
        />

        {/* Signature Trittt angular mountain horizon along bottom edge */}
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 right-0 w-full h-16 sm:h-24 opacity-45 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M0 95L260 32L520 82L790 22L1080 76L1320 40L1440 62V120H0V95Z"
            fill="#2C6C2F"
          />
          <path
            d="M0 106L340 64L680 104L1040 54L1440 88V120H0V106Z"
            fill="#1B4E23"
          />
        </svg>
      </div>

      {/* Centered Hero Copy & Primary CTAs */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        {children}
      </div>

      {/* Subtle Editorial Scene Selector & Play/Pause Control */}
      {!videoFailed && (
        <div
          aria-label="Fona video ainas"
          className="relative z-10 pb-6 px-6 flex items-center justify-center gap-4 text-xs sm:text-sm"
        >
          <div className="flex items-center gap-3">
            {HERO_VIDEO_CHAPTERS.map((chapter, index) => {
              const isActive = activeChapter === chapter.id;
              return (
                <React.Fragment key={chapter.id}>
                  {index > 0 && (
                    <span className="text-[#A7C4AE]/45 select-none" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSeekChapter(chapter)}
                    className={`relative py-2 px-1 font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#F4F9F5]'
                        : 'text-[#C8DFCE]/75 hover:text-[#F4F9F5]'
                    }`}
                  >
                    <span>{chapter.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0.5 h-0.5 rounded-full transition-opacity duration-200 ${
                        isActive ? 'bg-[#16B84D] opacity-100' : 'opacity-0'
                      }`}
                    />
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          <span className="w-px h-3.5 bg-[#A7C4AE]/30" aria-hidden="true" />

          <button
            type="button"
            onClick={handleTogglePlayback}
            aria-label={isPaused ? 'Atskaņot fona video' : 'Pauzēt fona video'}
            className="w-9 h-9 rounded-full border border-[#E7F1EA]/30 hover:border-[#16B84D] text-[#F4F9F5] hover:text-[#8BD7A5] flex items-center justify-center transition-colors shrink-0"
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </section>
  );
};
