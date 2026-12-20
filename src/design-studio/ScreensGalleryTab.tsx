import React, {useState} from 'react';
import {Check, Copy, Download, Maximize2, X} from 'lucide-react';
import {copyTextSafe, downloadTextFile} from '../utils/format';
import {STATEFUL_SCREEN_GROUPS, type ScreenStateVariant, type StatefulScreenGroup} from './screenStateSpecs';

type RoleFilter = 'All' | 'Customer' | 'Owner' | 'Deliverer' | 'Shared';

interface ScreensGalleryTabProps {
  onNotify: (title: string, detail?: string) => void;
}

export const ScreensGalleryTab: React.FC<ScreensGalleryTabProps> = ({onNotify}) => {
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('All');
  const [selectedStateByGroup, setSelectedStateByGroup] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [zoomItem, setZoomItem] = useState<{
    group: StatefulScreenGroup;
    state: ScreenStateVariant;
  } | null>(null);

  const visibleGroups =
    roleFilter === 'All'
      ? STATEFUL_SCREEN_GROUPS
      : STATEFUL_SCREEN_GROUPS.filter((g) => g.role === roleFilter);

  const getActiveState = (g: StatefulScreenGroup): ScreenStateVariant => {
    const id = selectedStateByGroup[g.id];
    return g.states.find((s) => s.stateId === id) || g.states[0];
  };

  const handleCopySvg = async (group: StatefulScreenGroup, variant: ScreenStateVariant) => {
    const ok = await copyTextSafe(variant.svg);
    if (ok) {
      setCopiedId(variant.stateId);
      onNotify(
        `${group.code} (${variant.stateLabel}) copied`,
        'Paste directly into Figma (Ctrl/Cmd + V) as editable vector layers.'
      );
      window.setTimeout(() => setCopiedId((c) => (c === variant.stateId ? null : c)), 1600);
    }
  };

  const badgeToneClass = (tone: ScreenStateVariant['badgeTone']) => {
    if (tone === 'teal') return 'bg-[#E6F4F4] text-[#0D7377]';
    if (tone === 'orange') return 'bg-[#FEF5E3] text-[#92400E]';
    if (tone === 'green') return 'bg-green-50 text-[#15803D]';
    if (tone === 'red') return 'bg-red-50 text-[#DC2626]';
    if (tone === 'slate') return 'bg-[#F1F5F9] text-[#475569]';
    return 'bg-[#EBF3FA] text-[#0A4D92]';
  };

  return (
    <div className="space-y-6">
      {/* Header & Role Filter */}
      <section className="royl-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[#1A2332] font-heading">
            App Screens &amp; Interactive State Artboards
          </h2>
          <p className="text-xs text-[#64748B]">
            Switch between states (Default, Selected, Empty, Error, Offline, QR, Delivered) and copy any screen directly to Figma.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['All', 'Customer', 'Owner', 'Deliverer', 'Shared'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={`royl-btn-press h-8 px-3.5 rounded-full text-xs font-semibold ${
                roleFilter === r
                  ? 'bg-[#0A4D92] text-white'
                  : 'bg-[#F8F9FA] border border-[#E2E8F0] text-[#475569] hover:text-[#1A2332]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </section>

      {/* Screen Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {visibleGroups.map((group) => {
          const active = getActiveState(group);
          const isDesktop = group.width >= 1000;
          const svgUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(active.svg)}`;

          return (
            <article
              key={group.id}
              className={`royl-card rounded-2xl overflow-hidden flex flex-col ${
                isDesktop ? 'md:col-span-2' : ''
              }`}
            >
              <div className="p-4 border-b border-[#E2E8F0] space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold text-[#0A4D92] tabular-nums">
                      {group.code} · {group.role} · {group.width}×{group.height}
                    </p>
                    <h3 className="text-sm font-bold text-[#1A2332] mt-0.5 font-heading">
                      {group.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setZoomItem({group, state: active})}
                    className="royl-btn-press w-8 h-8 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[#475569] hover:text-[#0A4D92] inline-flex items-center justify-center shrink-0"
                    aria-label={`Inspect ${group.title}`}
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Per-screen State Switcher */}
                <div className="flex flex-wrap gap-1.5" role="group" aria-label={`${group.title} states`}>
                  {group.states.map((st) => {
                    const selected = st.stateId === active.stateId;
                    return (
                      <button
                        key={st.stateId}
                        type="button"
                        onClick={() =>
                          setSelectedStateByGroup((prev) => ({...prev, [group.id]: st.stateId}))
                        }
                        className={`royl-btn-press h-7 px-2.5 rounded-full text-[11px] font-semibold ${
                          selected
                            ? 'bg-[#1A2332] text-white'
                            : 'bg-[#F8F9FA] border border-[#E2E8F0] text-[#475569] hover:text-[#1A2332]'
                        }`}
                      >
                        {st.stateLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-[#EDF1F5] p-4 flex items-center justify-center min-h-[260px] max-h-[360px] overflow-hidden">
                <img
                  src={svgUrl}
                  alt={`${group.code} ${group.title} — ${active.stateLabel}`}
                  className="max-h-[320px] w-auto object-contain rounded-xl shadow-sm bg-white"
                />
              </div>

              <div className="p-4 mt-auto space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs text-[#64748B] leading-relaxed">{active.description}</p>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold whitespace-nowrap ${badgeToneClass(
                      active.badgeTone
                    )}`}
                  >
                    {active.stateLabel}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopySvg(group, active)}
                    className="royl-btn-press flex-1 h-9 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    {copiedId === active.stateId ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedId === active.stateId ? 'Copied for Figma!' : 'Copy Screen SVG'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        `ROYL-${group.code}-${active.stateId}.svg`,
                        active.svg,
                        'image/svg+xml'
                      )
                    }
                    className="royl-btn-press h-9 px-3.5 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-xs font-semibold text-[#1A2332] inline-flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    .svg
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {zoomItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#1A2332]/60 backdrop-blur-[2px]"
            onClick={() => setZoomItem(null)}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold text-[#0A4D92]">
                  {zoomItem.group.code} · {zoomItem.state.stateLabel}
                </p>
                <h3 className="text-sm font-bold text-[#1A2332] font-heading">
                  {zoomItem.group.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopySvg(zoomItem.group, zoomItem.state)}
                  className="royl-btn-press h-8 px-3.5 rounded-full bg-[#0A4D92] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy SVG
                </button>
                <button
                  type="button"
                  onClick={() => setZoomItem(null)}
                  className="royl-btn-press w-8 h-8 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[#475569] inline-flex items-center justify-center"
                  aria-label="Close preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto overscroll-contain bg-[#EDF1F5] p-6 flex items-center justify-center">
              <img
                src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(zoomItem.state.svg)}`}
                alt={zoomItem.group.title}
                className="max-w-full max-h-[72vh] object-contain rounded-xl shadow-md bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
