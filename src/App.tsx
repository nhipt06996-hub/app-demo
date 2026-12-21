/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize,
  Menu,
  Minimize,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ALL_SLIDES, NAV_GROUPS, PROJECT_INFO } from './data/reportData';
import { LightboxModal, LightboxPayload } from './components/ui';
import {
  CompanyBusinessView,
  CompanyOverviewView,
  CompanySwotView,
  ExecutiveOverviewView,
  HomeView,
} from './components/sections/OverviewAndEnterprise';
import {
  InternshipWorkView,
  ObjectivesView,
  ProblemRationaleView,
} from './components/sections/ProblemAndObjectives';
import { ModelOverviewView } from './components/sections/ModelSheetsExplorer';
import {
  DesignGeminiCanvaView,
  WorkflowEmailView,
  WorkflowMakeView,
} from './components/sections/SolutionAndMakeAI';
import {
  ConclusionView,
  FeedbackView,
  LimitationsView,
  ProposalsView,
  ReferencesView,
  ResultsMetricsView,
  ResultsSummaryView,
} from './components/sections/ResultsAndProposals';

export default function App() {
  const [activeId, setActiveId] = useState<string>('home');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);

  const mainRef = useRef<HTMLDivElement>(null);

  const activeIndex = Math.max(
    0,
    ALL_SLIDES.findIndex((s) => s.id === activeId)
  );
  const activeSlide = ALL_SLIDES[activeIndex];
  const progressPct = ((activeIndex + 1) / ALL_SLIDES.length) * 100;

  const navigateTo = useCallback((id: string) => {
    setActiveId(id);
    setMobileMenuOpen(false);
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const goPrev = useCallback(() => {
    if (activeIndex > 0) {
      navigateTo(ALL_SLIDES[activeIndex - 1].id);
    }
  }, [activeIndex, navigateTo]);

  const goNext = useCallback(() => {
    if (activeIndex < ALL_SLIDES.length - 1) {
      navigateTo(ALL_SLIDES[activeIndex + 1].id);
    }
  }, [activeIndex, navigateTo]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Silently ignore if iframe blocks fullscreen API
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Keyboard arrow navigation when lightbox is closed
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightbox) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox, goNext, goPrev]);

  const renderSection = () => {
    const props = { onNavigate: navigateTo, onZoom: setLightbox };
    switch (activeId) {
      case 'home':
        return <HomeView {...props} />;
      case 'overview':
        return <ExecutiveOverviewView {...props} />;
      case 'company-overview':
        return <CompanyOverviewView {...props} />;
      case 'company-business':
        return <CompanyBusinessView {...props} />;
      case 'company-swot':
        return <CompanySwotView />;
      case 'internship-work':
        return <InternshipWorkView {...props} />;
      case 'problem-rationale':
        return <ProblemRationaleView {...props} />;
      case 'objectives':
        return <ObjectivesView {...props} />;
      case 'model-overview':
        return <ModelOverviewView {...props} />;
      case 'workflow-make':
        return <WorkflowMakeView {...props} />;
      case 'workflow-email':
        return <WorkflowEmailView {...props} />;
      case 'design-gemini-canva':
        return <DesignGeminiCanvaView {...props} />;
      case 'results-summary':
        return <ResultsSummaryView {...props} />;
      case 'results-metrics':
        return <ResultsMetricsView />;
      case 'feedback':
        return <FeedbackView {...props} />;
      case 'limitations':
        return <LimitationsView {...props} />;
      case 'proposals':
        return <ProposalsView {...props} />;
      case 'conclusion':
        return <ConclusionView {...props} />;
      case 'references':
        return <ReferencesView />;
      default:
        return <HomeView {...props} />;
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-navy-950 text-slate-200">
      {/* Brand header */}
      <div className="border-b border-white/10 px-4 py-4">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="flex min-w-0 flex-1 items-start gap-3 text-left focus-visible:outline-none"
          >
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white p-1 shadow-sm">
              <img
                src="/assets/report/led-hiep-tan-logo.png"
                alt="LED Hiệp Tân"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="font-display text-sm font-bold leading-snug text-white">
                {PROJECT_INFO.appName}
              </div>
              <p className="mt-1 text-[11px] leading-snug text-slate-400">
                {PROJECT_INFO.title}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Đóng menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Grouped nav links */}
      <nav
        className="thin-scroll flex-1 overflow-y-auto px-3 py-4 space-y-5"
        aria-label="Điều hướng báo cáo"
      >
        {NAV_GROUPS.map((group) => {
          const groupEmojiMap: Record<string, string> = {
            overview: '🏠',
            enterprise: '🏢',
            problem: '🎯',
            solution: '⚙️',
            results: '📊',
            proposals: '💡',
            references: '📚',
          };
          return (
            <div key={group.id}>
              <div className="mb-1.5 flex items-center gap-1.5 px-2.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                <span aria-hidden="true" className="text-xs leading-none">
                  {groupEmojiMap[group.id] ?? '•'}
                </span>
                <span>{group.title}</span>
              </div>
              <ul className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                        isActive
                          ? 'bg-orange-500/15 font-semibold text-orange-300'
                          : 'font-medium text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          isActive ? 'bg-orange-400' : 'bg-white/20'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </button>
                  </li>
                );
              })}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* Bottom restart action */}
      <div className="border-t border-white/10 p-3">
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-bold tracking-wide text-white uppercase transition-colors hover:bg-orange-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Trình chiếu từ đầu
        </button>
        <div className="mt-2.5 truncate text-center text-[10px] text-slate-400">
          {PROJECT_INFO.student} · {PROJECT_INFO.university}
        </div>
      </div>
    </div>
  );

  const isDarkSlide = activeId === 'home' || activeId === 'conclusion';

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#F5F7FB]">
      {/* Desktop fixed collapsible sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-navy-800 transition-all duration-200 lg:block ${
          sidebarOpen ? 'w-[272px]' : 'w-0 overflow-hidden border-r-0'
        }`}
      >
        <div className="h-full w-[272px]">{sidebarContent}</div>
      </aside>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-40 flex bg-slate-950/60 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-[280px] max-w-[85vw] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {sidebarContent}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main workspace column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top control bar */}
        <header className="relative z-20 flex h-[60px] shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
              aria-label="Mở danh mục báo cáo"
            >
              <Menu className="h-4 w-4" />
            </button>

            {/* Desktop sidebar collapse toggle */}
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 lg:flex"
              aria-label={sidebarOpen ? 'Thu gọn thanh bên' : 'Mở thanh bên'}
              title={sidebarOpen ? 'Thu gọn thanh bên' : 'Mở thanh bên'}
            >
              {sidebarOpen ? (
                <PanelLeftClose className="h-4 w-4" />
              ) : (
                <PanelLeftOpen className="h-4 w-4" />
              )}
            </button>

            <div className="min-w-0">
              <div className="truncate text-[11px] font-medium text-slate-500">
                {activeSlide.group}
              </div>
              <div className="truncate font-display text-sm font-bold text-slate-900">
                {activeSlide.shortTitle}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Slide counter */}
            <span className="hidden font-mono text-xs font-semibold text-slate-500 tabular-nums sm:inline">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(ALL_SLIDES.length).padStart(2, '0')}
            </span>

            {/* Prev / Next */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={goPrev}
                disabled={activeIndex === 0}
                className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                aria-label="Phần trước"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Quay lại</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={activeIndex === ALL_SLIDES.length - 1}
                className="flex h-9 items-center gap-1 rounded-lg bg-navy-900 px-3 text-xs font-semibold text-white transition-colors hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                aria-label="Phần tiếp theo"
              >
                <span className="hidden sm:inline">Tiếp tục</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Fullscreen toggle */}
            <button
              type="button"
              onClick={toggleFullscreen}
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 sm:flex"
              aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Trình chiếu toàn màn hình'}
              title={isFullscreen ? 'Thoát toàn màn hình' : 'Trình chiếu toàn màn hình'}
            >
              {isFullscreen ? (
                <Minimize className="h-4 w-4" />
              ) : (
                <Maximize className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Linear progress bar along top bar bottom edge */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-slate-100">
            <div
              className="h-full bg-orange-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </header>

        {/* Scrollable slide content viewport */}
        <main
          ref={mainRef}
          className={`thin-scroll flex-1 overflow-y-auto p-5 sm:p-8 ${
            isDarkSlide ? 'bg-navy-950' : 'bg-[#F5F7FB]'
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              {renderSection()}
            </motion.div>
          </AnimatePresence>

          {/* Subtle bottom slide navigation strip for light slides */}
          {!isDarkSlide && (
            <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 text-xs">
              <button
                type="button"
                onClick={goPrev}
                disabled={activeIndex === 0}
                className="inline-flex items-center gap-1.5 font-semibold text-slate-600 transition-colors hover:text-slate-900 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                {activeIndex > 0 ? ALL_SLIDES[activeIndex - 1].shortTitle : 'Đầu báo cáo'}
              </button>
              <span className="font-mono text-slate-400 tabular-nums">
                Dùng phím ← / → để chuyển nội dung · {activeIndex + 1}/{ALL_SLIDES.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                disabled={activeIndex === ALL_SLIDES.length - 1}
                className="inline-flex items-center gap-1.5 font-semibold text-blue-700 transition-colors hover:text-orange-600 disabled:opacity-40"
              >
                {activeIndex < ALL_SLIDES.length - 1
                  ? ALL_SLIDES[activeIndex + 1].shortTitle
                  : 'Cuối báo cáo'}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Global zoom lightbox */}
      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
