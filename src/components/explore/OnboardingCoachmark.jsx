import React, { useState, useEffect } from 'react';
import { HelpCircle, X, ChevronRight, Sparkles, Compass, Landmark, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { EXPLORE_I18N } from '../../data/exploreData';

export default function OnboardingCoachmark({
  isPanelOpen = false,
  lang = 'VI',
}) {
  const STORAGE_KEY = 'museum_explore_onboarding_v2';
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const t = EXPLORE_I18N[lang] || EXPLORE_I18N.VI;

  const steps = [
    {
      title: lang === 'VI' ? '1. Sân khấu sự kiện 100dvh' : '1. 100dvh Events Stage',
      desc: t.stepStage,
      icon: <Sparkles className="w-4 h-4 text-amber-500" />,
    },
    {
      title: lang === 'VI' ? '2. Thanh điều khiển trung tâm' : '2. Central Control Dock',
      desc: t.stepDock,
      icon: <Compass className="w-4 h-4 text-amber-500" />,
    },
    {
      title: lang === 'VI' ? '3. Khám phá chuyên sâu' : '3. In-Depth Discovery Panels',
      desc: t.stepPanels,
      icon: <Layers className="w-4 h-4 text-amber-500" />,
    },
  ];

  // If panel is open, hide completely (Requirement 8)
  if (isPanelOpen) return null;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsOpen(false);
      try {
        localStorage.setItem(STORAGE_KEY, 'seen');
      } catch (e) {}
    }
  };

  const handleDismiss = () => {
    setIsOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, 'seen');
    } catch (e) {}
  };

  return (
    <aside aria-label="Hướng dẫn khám phá" className="fixed bottom-5 left-4 sm:left-6 z-40 select-none pointer-events-auto">
      {/* Closed State Trigger Button */}
      {!isOpen ? (
        <button
          onClick={() => {
            setCurrentStep(0);
            setIsOpen(true);
          }}
          className="inline-flex items-center gap-2 p-2 sm:px-3.5 sm:py-2 rounded-full bg-white/95 hover:bg-[#FAF8F5] text-[#1C2024] backdrop-blur-md border border-[#E2DED5] shadow-md hover:scale-105 active:scale-95 transition-all text-xs font-sans font-medium"
          title={t.howToExplore}
          aria-label={t.howToExplore}
        >
          <HelpCircle className="w-4 h-4 text-[#1C2024]" />
          <span className="hidden sm:inline">{t.howToExplore}</span>
        </button>
      ) : (
        /* 3-Step Guided Tour Card */
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 15 }}
          className="w-72 sm:w-80 p-4 rounded-2xl bg-white/95 backdrop-blur-xl border border-[#E2DED5] text-[#242424] shadow-2xl space-y-3"
        >
          <div className="flex items-center justify-between pb-2 border-b border-[#E2DED5]">
            <div className="flex items-center gap-2 text-xs font-mono text-[#1C2024] font-semibold">
              {steps[currentStep].icon}
              <span>BƯỚC {currentStep + 1} / {steps.length}</span>
            </div>
            <button
              onClick={handleDismiss}
              className="p-1 rounded-full text-[#6F6B64] hover:text-[#242424] transition-colors"
              title="Đóng hướng dẫn"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div>
            <h4 className="font-serif font-bold text-sm text-[#1C2024] mb-1">
              {steps[currentStep].title}
            </h4>
            <p className="font-sans font-normal text-xs text-[#6F6B64] leading-relaxed">
              {steps[currentStep].desc}
            </p>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1">
              {steps.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 rounded-full transition-all ${
                    currentStep === i ? 'w-4 bg-[#1C2024]' : 'w-1 bg-[#E2DED5]'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#1C2024] text-white font-sans font-semibold text-[11px] hover:bg-[#0C1014] transition-colors shadow-xs"
            >
              <span>{currentStep === steps.length - 1 ? 'Hoàn tất' : 'Tiếp theo'}</span>
              <ChevronRight className="w-3 h-3 text-[#D8D5CD]" />
            </button>
          </div>
        </motion.div>
      )}
    </aside>
  );
}
