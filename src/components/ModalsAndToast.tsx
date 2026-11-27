import React, { useEffect } from 'react';
import { CheckCircle2, Download, X } from 'lucide-react';
import { BlogPost, ABOUT_EXTENDED_PARAGRAPHS } from '../data/content';
import { BlogLandscapeArt, KiwiLogoMark } from './PaperCutArt';

interface ApkDownloadModalProps {
  open: boolean;
  progress: number;
  status: 'idle' | 'downloading' | 'complete';
  onClose: () => void;
  onStartDownload: () => void;
}

export function ApkDownloadModal({
  open,
  progress,
  status,
  onClose,
  onStartDownload,
}: ApkDownloadModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06100A]/80 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apk-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md rounded-3xl bg-[#E7F1EA] border border-[#1B4E23]/15 p-7 paper-cut-dark text-[#142218]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Aizvērt APK lejupielādes logu"
          className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center text-[#1B4E23] hover:bg-[#D5E6DA] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-12 h-12 rounded-full bg-[#F8FBF9] border-2 border-[#16B84D] flex items-center justify-center shadow-xs">
            <KiwiLogoMark className="w-7 h-7" />
          </div>
          <div>
            <h3 id="apk-modal-title" className="font-michroma text-lg text-[#142218]">
              Trittt APK
            </h3>
            <p className="text-xs text-[#4E6B55] tabular-nums">
              Android 8.0+ · v1.0 · ~12 MB
            </p>
          </div>
        </div>

        {status === 'complete' ? (
          <div className="space-y-4 py-2">
            <div className="flex items-start gap-3 rounded-2xl bg-[#F8FBF9] border border-[#16B84D]/50 p-4">
              <CheckCircle2 className="w-5 h-5 text-[#16B84D] shrink-0 mt-0.5" />
              <div className="text-sm leading-relaxed">
                <p className="font-semibold text-[#142218]">Lejupielāde sagatavota</p>
                <p className="text-[#4E6B55] mt-1">
                  Atver <span className="text-[#142218] font-medium">trittt-v1.0.apk</span> savā
                  Android tālrunī un piešķir fiziskās aktivitātes sensora atļauju.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full bg-[#16B84D] hover:bg-[#129E41] text-[#081F0D] font-semibold py-3 px-6 rounded-full transition-colors"
            >
              Aizvērt
            </button>
          </div>
        ) : status === 'downloading' ? (
          <div className="space-y-4 py-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#4E6B55]">Sagatavo trittt-v1.0.apk…</span>
              <span className="font-semibold text-[#14531B] tabular-nums">{progress}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#D1E3D6] overflow-hidden">
              <div
                className="h-full bg-[#16B84D] transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-[#4E6B55]">
              Nav reklāmu, nav izsekotāju, nav nepieciešams Google konts.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            <ol className="space-y-2.5 text-sm text-[#1B4E23] list-decimal list-inside leading-relaxed bg-[#F8FBF9] rounded-2xl p-4 border border-white">
              <li>Lejupielādē oficiālo pakotni <span className="font-semibold text-[#142218]">trittt-v1.0.apk</span>.</li>
              <li>Atļauj instalēšanu no pārlūka Android drošības iestatījumos.</li>
              <li>Pievieno Trittt logrīku sākumekrānam un sāc iet.</li>
            </ol>

            <button
              type="button"
              onClick={onStartDownload}
              className="w-full bg-[#16B84D] hover:bg-[#129E41] text-[#081F0D] font-semibold py-3.5 px-6 rounded-full transition-colors flex items-center justify-center gap-2.5 whitespace-nowrap shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Lejupielādēt trittt-v1.0.apk</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface BlogReaderModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export function BlogReaderModal({ post, onClose }: BlogReaderModalProps) {
  useEffect(() => {
    if (!post) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071D0B]/80 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article className="relative w-full max-w-2xl my-auto rounded-3xl bg-[#F4F9F5] text-[#142218] p-6 sm:p-8 paper-cut-dark max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Aizvērt rakstu"
          className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center text-[#1B4E23] hover:bg-[#E1EDE4] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-xs text-[#4E6B55] flex items-center gap-2 mb-3">
          <span>{post.date}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>

        <h3
          id="blog-modal-title"
          className="font-michroma text-xl sm:text-2xl text-[#142218] leading-snug pr-10 mb-6"
        >
          {post.title}
        </h3>

        <div className="mb-6">
          <BlogLandscapeArt variant={post.artVariant} title={post.title} />
        </div>

        <div className="space-y-4 text-[#1B4E23] text-base leading-relaxed">
          {post.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-8 pt-5 border-t border-[#1B4E23]/15 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="bg-[#0E2B14] hover:bg-[#1B4E23] text-[#F4F9F5] font-medium px-6 py-2.5 rounded-full transition-colors"
          >
            Aizvērt rakstu
          </button>
        </div>
      </article>
    </div>
  );
}

interface AboutStoryModalProps {
  open: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export function AboutStoryModal({ open, onClose, onDownload }: AboutStoryModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071D0B]/80 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl rounded-3xl bg-[#F4F9F5] text-[#142218] p-6 sm:p-8 paper-cut-dark max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Aizvērt sadaļu Par Trittt"
          className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center text-[#1B4E23] hover:bg-[#E1EDE4] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#E7F1EA] border-2 border-[#16B84D] flex items-center justify-center">
            <KiwiLogoMark className="w-6 h-6" />
          </div>
          <h3 id="about-modal-title" className="font-michroma text-xl text-[#142218]">
            Trittt filozofija
          </h3>
        </div>

        <div className="space-y-4 text-[#1B4E23] text-base leading-relaxed">
          {ABOUT_EXTENDED_PARAGRAPHS.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-7 pt-5 border-t border-[#1B4E23]/15 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onDownload();
            }}
            className="bg-[#16B84D] hover:bg-[#129E41] text-[#081F0D] font-semibold px-6 py-2.5 rounded-full transition-colors"
          >
            Lejupielādēt APK
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-medium text-[#1B4E23] hover:text-[#142218] px-4 py-2"
          >
            Aizvērt
          </button>
        </div>
      </div>
    </div>
  );
}

interface ToastBannerProps {
  message: string | null;
  onDismiss: () => void;
}

export function ToastBanner({ message, onDismiss }: ToastBannerProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm rounded-full bg-[#F8FBF9] text-[#142218] border-2 border-[#16B84D] px-5 py-3 shadow-xl flex items-center gap-3"
    >
      <CheckCircle2 className="w-5 h-5 text-[#16B84D] shrink-0" />
      <span className="text-sm font-medium leading-snug">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Aizvērt paziņojumu"
        className="ml-auto text-[#4E6B55] hover:text-[#142218] p-1"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
