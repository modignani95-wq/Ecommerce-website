import React, {useState} from 'react';
import {
  Check,
  Cloud,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  Layers,
  Maximize2,
  MessageSquare,
  X,
} from 'lucide-react';
import {useStore} from '../context/StoreContext';
import {copyTextSafe, downloadTextFile} from '../utils/format';
import {FIGMA_DESIGN_TOKENS, FIGMA_SCREENS, type FigmaScreenSpec} from './figmaExport';

type GroupFilter = 'All' | 'Shared' | 'Customer' | 'Owner' | 'Deliverer';

const GROUPS: GroupFilter[] = ['All', 'Shared', 'Customer', 'Owner', 'Deliverer'];

export const FigmaHubView: React.FC = () => {
  const {pushToast} = useStore();
  const [group, setGroup] = useState<GroupFilter>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [zoomScreen, setZoomScreen] = useState<FigmaScreenSpec | null>(null);

  const visible =
    group === 'All' ? FIGMA_SCREENS : FIGMA_SCREENS.filter((s) => s.group === group);

  const markCopied = (id: string, title: string) => {
    setCopiedId(id);
    pushToast(title, 'Paste directly in Figma (Ctrl/Cmd + V) to edit vector layers.', 'success');
    window.setTimeout(() => {
      setCopiedId((cur) => (cur === id ? null : cur));
    }, 1800);
  };

  const handleCopySvg = async (screen: FigmaScreenSpec) => {
    const ok = await copyTextSafe(screen.svg);
    if (ok) {
      markCopied(screen.id, `${screen.code} SVG copied`);
    } else {
      pushToast('Copy blocked', 'Use the Download SVG button instead.', 'warning');
    }
  };

  const handleDownloadSvg = (screen: FigmaScreenSpec) => {
    downloadTextFile(`ROYL-${screen.code}-${screen.id}.svg`, screen.svg, 'image/svg+xml');
    pushToast(`Downloaded ${screen.code} SVG`, 'Drag the file directly onto your Figma canvas.', 'info');
  };

  const handleCopyTokens = async () => {
    const json = JSON.stringify(FIGMA_DESIGN_TOKENS, null, 2);
    const ok = await copyTextSafe(json);
    if (ok) {
      setCopiedId('tokens');
      pushToast('Design tokens JSON copied', 'Ready for Figma Variables / Tokens Studio.', 'success');
      window.setTimeout(() => setCopiedId((cur) => (cur === 'tokens' ? null : cur)), 1800);
    } else {
      pushToast('Copy blocked', 'Use Download Tokens instead.', 'warning');
    }
  };

  const handleDownloadTokens = () => {
    downloadTextFile(
      'royl-supermarket-figma-tokens.json',
      JSON.stringify(FIGMA_DESIGN_TOKENS, null, 2),
      'application/json'
    );
    pushToast('Tokens downloaded', 'royl-supermarket-figma-tokens.json saved.', 'info');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 space-y-8 pb-16">
      {/* Header Banner */}
      <section className="royl-card rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#0A4D92] inline-flex items-center gap-1.5">
            <Layers className="w-4 h-4" />
            Figma Blueprint &amp; MCP Workflow Kit
          </p>
          <h1 className="mt-1.5 text-2xl md:text-3xl font-bold text-[#1A2332] tracking-tight font-heading">
            Copy-Ready Screen Artboards (G1–D2)
          </h1>
          <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
            Every screen exports as clean, named SVG vector layers (390×844 mobile &amp; 1440×900 desktop) updated to the official ROYL Supermarket Royal Blue, Deep Teal &amp; Vibrant Orange design system. Paste directly into Figma, tweak freely, and link back via MCP.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyTokens}
            className="inline-flex items-center gap-2 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white px-5 h-10 text-xs font-semibold transition-colors whitespace-nowrap"
          >
            {copiedId === 'tokens' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            Copy Tokens JSON
          </button>
          <button
            type="button"
            onClick={handleDownloadTokens}
            className="inline-flex items-center gap-2 rounded-full bg-[#EBF3FA] hover:bg-blue-100 text-[#0A4D92] px-5 h-10 text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Download Tokens
          </button>
        </div>
      </section>

      {/* Group Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {GROUPS.map((g) => {
            const active = group === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`px-4 h-9 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#0A4D92] text-white border-[#0A4D92]'
                    : 'bg-white text-[#64748B] border-[#E2E8F0] hover:bg-[#EBF3FA] hover:text-[#0A4D92]'
                }`}
              >
                {g}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-[#64748B] tabular-nums">
          Showing {visible.length} of {FIGMA_SCREENS.length} editable SVG artboards
        </p>
      </div>

      {/* Artboard Gallery */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {visible.map((screen) => {
          const isDesktop = screen.width >= 1000;
          const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(screen.svg)}`;
          return (
            <article
              key={screen.id}
              className={`royl-card rounded-2xl overflow-hidden flex flex-col ${
                isDesktop ? 'md:col-span-2' : ''
              }`}
            >
              <div className="p-4 border-b border-[#E2E8F0] flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold text-[#0A4D92] tabular-nums">
                    {screen.code} · {screen.group} · {screen.width}×{screen.height}
                  </p>
                  <h2 className="text-sm font-bold text-[#1A2332] mt-0.5 font-heading">
                    {screen.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomScreen(screen)}
                  className="w-8 h-8 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[#64748B] hover:text-[#0A4D92] hover:bg-[#EBF3FA] inline-flex items-center justify-center transition-colors"
                  aria-label={`Inspect ${screen.title}`}
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-[#EDF1F5] p-4 flex items-center justify-center min-h-[240px] max-h-[340px] overflow-hidden">
                <img
                  src={svgDataUrl}
                  alt={`${screen.code} ${screen.title} wireframe artboard`}
                  className="max-h-[300px] w-auto object-contain rounded-xl shadow-sm bg-white"
                />
              </div>

              <div className="p-4 mt-auto flex flex-col gap-3">
                <p className="text-xs text-[#64748B] leading-relaxed">{screen.description}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopySvg(screen)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white h-9 px-3 text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    {copiedId === screen.id ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedId === screen.id ? 'Copied!' : 'Copy SVG for Figma'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadSvg(screen)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] hover:bg-[#EBF3FA] text-[#1A2332] hover:text-[#0A4D92] h-9 px-3.5 text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    .svg
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Reference Assets */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-[#1A2332] font-heading">
            Attached Brand Reference Sheets
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Your uploaded ROYL Web Brand Kit and Identity System sheets kept alongside the SVG exports.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="royl-card rounded-2xl overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/ROYL___Web_brand_kit_fdb7feaa.jpg`}
              alt="ROYL Web Brand Kit"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="royl-card rounded-2xl overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/Brand_identity_064eb42d.jpg`}
              alt="ROYL Supermarket Brand Identity and Website Design System"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Figma MCP Steps + Roadmap */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 royl-card rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-[#1A2332] font-heading">
            How to Edit in Figma &amp; Connect MCP
          </h2>
          <ol className="space-y-3 text-xs text-[#64748B] leading-relaxed">
            <li>
              <strong className="text-[#1A2332]">1. Paste Artboards:</strong> Click <em>Copy SVG for Figma</em> on any card, open Figma, and press{' '}
              <code className="font-mono bg-[#F8F9FA] border border-[#E2E8F0] px-1.5 py-0.5 rounded text-[#1A2332]">
                Ctrl/Cmd + V
              </code>
              .
            </li>
            <li>
              <strong className="text-[#1A2332]">2. Import Variables:</strong> Copy or download the Tokens JSON and import colors, radii, and type sizes into Figma Variables.
            </li>
            <li>
              <strong className="text-[#1A2332]">3. Link via MCP:</strong> Make visual adjustments in Figma and share the updated node link via MCP to sync edits back here.
            </li>
          </ol>
        </div>

        <div className="lg:col-span-7 royl-card rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-[#1A2332] font-heading">Next Milestones</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] p-4 space-y-1.5">
              <Cloud className="w-4 h-4 text-[#0A4D92]" />
              <h3 className="text-xs font-bold text-[#1A2332]">1. Cloud Database + Auth</h3>
              <p className="text-[11px] text-[#64748B] leading-relaxed">
                Move from local browser sync to Firestore or Supabase so real phones stay synced across networks.
              </p>
            </div>
            <div className="rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] p-4 space-y-1.5">
              <CreditCard className="w-4 h-4 text-[#F57C00]" />
              <h3 className="text-xs font-bold text-[#1A2332]">2. Live UPI Gateway</h3>
              <p className="text-[11px] text-[#64748B] leading-relaxed">
                Swap the test modal for Razorpay or PhonePe dynamic QR with signed backend webhooks.
              </p>
            </div>
            <div className="rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] p-4 space-y-1.5">
              <MessageSquare className="w-4 h-4 text-[#0D7377]" />
              <h3 className="text-xs font-bold text-[#1A2332]">3. Push Alerts &amp; Scale</h3>
              <p className="text-[11px] text-[#64748B] leading-relaxed">
                Add Web Push notifications, SMS fallback, and full grocery categories.
              </p>
            </div>
          </div>
          <a
            href="https://www.figma.com/developers/api"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A4D92] hover:underline"
          >
            Figma Developer Docs
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* Zoom Modal */}
      {zoomScreen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#1A2332]/60 backdrop-blur-[2px]"
            onClick={() => setZoomScreen(null)}
          />
          <div className="relative max-w-5xl w-full max-h-[90vh] rounded-2xl bg-white shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-[#1A2332] font-heading">
                {zoomScreen.code} — {zoomScreen.title} ({zoomScreen.width}×{zoomScreen.height})
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopySvg(zoomScreen)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white px-4 h-9 text-xs font-semibold"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy SVG
                </button>
                <button
                  type="button"
                  onClick={() => setZoomScreen(null)}
                  className="w-9 h-9 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[#64748B] inline-flex items-center justify-center"
                  aria-label="Close preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-[#EDF1F5] p-6 flex items-center justify-center">
              <img
                src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(zoomScreen.svg)}`}
                alt={zoomScreen.title}
                className="max-w-full h-auto bg-white rounded-xl shadow-md"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
