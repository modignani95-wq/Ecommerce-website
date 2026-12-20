import React, {useState} from 'react';
import {
  CheckCircle2,
  Component,
  ExternalLink,
  GitBranch,
  Layers,
  Palette,
  Smartphone,
  X,
} from 'lucide-react';
import roylIconSvg from '../assets/favicon.svg';
import {AppFlowsTab} from './AppFlowsTab';
import {ComponentsStatesTab} from './ComponentsStatesTab';
import {FoundationsTab} from './FoundationsTab';
import {ScreensGalleryTab} from './ScreensGalleryTab';

type StudioTab = 'FOUNDATIONS' | 'COMPONENTS' | 'SCREENS' | 'FLOWS';

export default function DesignSystemApp() {
  const [activeTab, setActiveTab] = useState<StudioTab>('FOUNDATIONS');
  const [toast, setToast] = useState<{title: string; detail?: string} | null>(null);

  const notify = (title: string, detail?: string) => {
    setToast({title, detail});
    window.setTimeout(() => {
      setToast((cur) => (cur?.title === title ? null : cur));
    }, 2600);
  };

  const tabs: Array<{id: StudioTab; label: string; icon: React.ReactNode}> = [
    {id: 'FOUNDATIONS', label: 'Foundations & Tokens', icon: <Palette className="w-4 h-4" />},
    {id: 'COMPONENTS', label: 'Components & States', icon: <Component className="w-4 h-4" />},
    {id: 'SCREENS', label: 'App Screens', icon: <Smartphone className="w-4 h-4" />},
    {id: 'FLOWS', label: 'App Flows', icon: <GitBranch className="w-4 h-4" />},
  ];

  const prototypeUrl =
    typeof window !== 'undefined'
      ? `${window.location.protocol}//${window.location.hostname}:3000/`
      : 'http://localhost:3000/';

  return (
    <div className="min-h-screen bg-[#EDF1F5] text-[#1A2332]">
      {/* Studio Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-9 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] p-1 inline-flex items-center justify-center shrink-0">
              <img src={roylIconSvg} alt="ROYL" className="w-full h-full object-contain" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-bold text-[#1A2332] font-heading truncate">
                  ROYL Design System &amp; Figma Studio
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#EBF3FA] text-[#0A4D92] px-2.5 py-0.5 text-[10.5px] font-bold">
                  <Layers className="w-3 h-3" />
                  Port 3001
                </span>
              </div>
              <p className="text-[11px] text-[#64748B] truncate">
                Copy tokens, component states, screen artboards, and app flows directly to Figma
              </p>
            </div>
          </div>

          <a
            href={prototypeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="royl-btn-press inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white text-xs font-semibold whitespace-nowrap shrink-0"
          >
            Open Test Prototype (:3000)
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Workspace Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 border-t border-[#E2E8F0] flex items-center gap-1.5 overflow-x-auto no-scrollbar py-2">
          {tabs.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`royl-btn-press inline-flex items-center gap-2 h-9 px-4 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1A2332] text-white'
                    : 'bg-transparent text-[#475569] hover:bg-[#F8F9FA] hover:text-[#1A2332]'
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Studio Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 pb-20">
        {activeTab === 'FOUNDATIONS' && <FoundationsTab onNotify={notify} />}
        {activeTab === 'COMPONENTS' && <ComponentsStatesTab onNotify={notify} />}
        {activeTab === 'SCREENS' && <ScreensGalleryTab onNotify={notify} />}
        {activeTab === 'FLOWS' && <AppFlowsTab onNotify={notify} />}
      </main>

      {/* Studio Copy Toast */}
      {toast && (
        <div
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 w-[min(360px,calc(100vw-32px))] royl-card rounded-2xl px-4 py-3 flex items-start gap-2.5 animate-fade-slide-up"
        >
          <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#1A2332]">{toast.title}</p>
            {toast.detail && <p className="text-[11px] text-[#64748B] mt-0.5">{toast.detail}</p>}
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-[#64748B] hover:text-[#1A2332] p-1 rounded-full"
            aria-label="Dismiss"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
