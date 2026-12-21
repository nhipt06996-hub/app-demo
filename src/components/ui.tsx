import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export interface LightboxPayload {
  src: string;
  title: string;
  caption?: string;
}

interface SectionHeaderProps {
  sectionTag: string;
  title: string;
  lead: string;
  dark?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  sectionTag,
  title,
  lead,
  dark = false,
}) => (
  <header className="mb-8 max-w-4xl">
    <div
      className={`mb-2 text-xs font-semibold tracking-wider uppercase ${
        dark ? 'text-orange-400' : 'text-orange-600'
      }`}
    >
      {sectionTag}
    </div>
    <h1
      className={`font-display text-3xl font-bold tracking-tight sm:text-4xl [text-wrap:balance] ${
        dark ? 'text-white' : 'text-slate-900'
      }`}
    >
      {title}
    </h1>
    <p
      className={`mt-3 text-base leading-relaxed max-w-3xl ${
        dark ? 'text-slate-300' : 'text-slate-600'
      }`}
    >
      {lead}
    </p>
  </header>
);

export const SourceCaption: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({
  children,
  dark = false,
}) => (
  <p className={`mt-3 text-xs italic ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
    {children}
  </p>
);

interface ZoomableImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  imgClass?: string;
  onZoom: (payload: LightboxPayload) => void;
  bgClass?: string;
}

export const ZoomableImage: React.FC<ZoomableImageProps> = ({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[16/10]',
  imgClass = 'object-contain',
  onZoom,
  bgClass = 'bg-slate-50',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="group w-full">
      <button
        type="button"
        onClick={() => !failed && onZoom({ src, title: alt, caption })}
        className={`relative block w-full overflow-hidden rounded-xl border border-slate-200 ${bgClass} transition-shadow duration-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${aspectClass} ${
          failed ? 'cursor-default' : 'cursor-zoom-in'
        }`}
        aria-label={`Phóng to hình: ${alt}`}
      >
        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-slate-400">
            <ImageOff className="h-7 w-7" />
            <span className="text-xs font-medium text-slate-500">{alt}</span>
            <span className="text-[11px] text-slate-400">Ảnh báo cáo đang được bổ sung</span>
          </div>
        ) : (
          <>
            <img
              src={src}
              alt={alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className={`h-full w-full ${imgClass} transition-transform duration-300 group-hover:scale-[1.015]`}
            />
            <span className="pointer-events-none absolute right-2.5 bottom-2.5 flex items-center gap-1.5 rounded-lg bg-slate-900/75 px-2.5 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5" />
              Phóng to
            </span>
          </>
        )}
      </button>
      {caption && (
        <figcaption className="mt-2 text-xs text-slate-500 leading-snug">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

interface LightboxModalProps {
  item: LightboxPayload | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-slate-900 border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="min-w-0">
                <h3 className="truncate font-display text-sm font-semibold text-white sm:text-base">
                  {item.title}
                </h3>
                {item.caption && (
                  <p className="truncate text-xs text-slate-400">{item.caption}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                aria-label="Đóng ảnh"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-slate-950 p-3 sm:p-6">
              {onPrev && (
                <button
                  type="button"
                  onClick={onPrev}
                  className="absolute left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 text-white border border-white/15 hover:bg-orange-500 transition-colors"
                  aria-label="Ảnh trước"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}
              <img
                src={item.src}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="max-h-[76vh] w-auto max-w-full rounded-lg bg-white object-contain shadow-lg"
              />
              {onNext && (
                <button
                  type="button"
                  onClick={onNext}
                  className="absolute right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 text-white border border-white/15 hover:bg-orange-500 transition-colors"
                  aria-label="Ảnh tiếp theo"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
