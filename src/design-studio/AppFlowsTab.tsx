import React, {useState} from 'react';
import {ArrowRight, Check, Copy, Download, GitBranch, LayoutGrid, SplitSquareVertical} from 'lucide-react';
import {copyTextSafe, downloadTextFile} from '../utils/format';
import {
  APP_FLOW_EDGES,
  APP_FLOW_NODES,
  buildAppFlowchartSvg,
  buildConnectedScreenFlowSvg,
  STATEFUL_SCREEN_GROUPS,
  type FlowNodeSpec,
} from './screenStateSpecs';

type FlowViewMode = 'BOTH' | 'FLOWCHART' | 'SCREENS';

interface AppFlowsTabProps {
  onNotify: (title: string, detail?: string) => void;
}

const CONNECTED_FLOW_SEQUENCE = [
  {groupId: 'screen-group-c1', stateIndex: 1, trigger: 'Tap "+ Add" → "View Cart"', step: '1. Storefront'},
  {groupId: 'screen-group-c2', stateIndex: 0, trigger: 'Confirm Address & Map Pin', step: '2. Checkout'},
  {groupId: 'screen-group-c3', stateIndex: 0, trigger: 'Simulate UPI / Place COD', step: '3. Payment'},
  {groupId: 'screen-group-o1', stateIndex: 0, trigger: 'Confirm → Mark Packed', step: '4. Owner Queue'},
  {groupId: 'screen-group-d1', stateIndex: 0, trigger: 'Open Delivery & Map', step: '5. Partner List'},
  {groupId: 'screen-group-d2', stateIndex: 0, trigger: 'Collect Cash / QR → Deliver', step: '6. Doorstep PoD'},
  {groupId: 'screen-group-c4', stateIndex: 1, trigger: '5/5 Steps Synced Live', step: '7. Delivered'},
];

export const AppFlowsTab: React.FC<AppFlowsTabProps> = ({onNotify}) => {
  const [viewMode, setViewMode] = useState<FlowViewMode>('BOTH');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('n-shop');
  const [screenScale, setScreenScale] = useState<number>(1);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, svg: string, label: string) => {
    const ok = await copyTextSafe(svg);
    if (ok) {
      setCopiedKey(key);
      onNotify(`${label} SVG copied`, 'Paste directly into Figma (Ctrl/Cmd + V) to edit nodes & arrows.');
      window.setTimeout(() => setCopiedKey((c) => (c === key ? null : c)), 1600);
    }
  };

  const selectedNode = APP_FLOW_NODES.find((n) => n.id === selectedNodeId) || APP_FLOW_NODES[0];
  const outgoingEdges = APP_FLOW_EDGES.filter((e) => e.from === selectedNode.id);

  const actorStyle = (actor: FlowNodeSpec['actor']) => {
    if (actor === 'Customer') return 'bg-[#EBF3FA] text-[#0A4D92] border-[#93C5FD]';
    if (actor === 'Owner') return 'bg-[#FEF5E3] text-[#92400E] border-[#FCD34D]';
    if (actor === 'Deliverer') return 'bg-[#E6F4F4] text-[#0D7377] border-[#99F6E4]';
    return 'bg-[#F1F5F9] text-[#1A2332] border-[#CBD5E1]';
  };

  return (
    <div className="space-y-6">
      {/* Top Control Bar */}
      <section className="royl-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[#1A2332] font-heading">
            App Flows — Flowchart &amp; Connected Screen Canvas
          </h2>
          <p className="text-xs text-[#64748B]">
            Inspect the complete Customer → Owner → Deliverer journey as both a logic flowchart and connected Figma screen frames.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Flow display mode">
          {(
            [
              {id: 'BOTH', label: 'Both Views', icon: <SplitSquareVertical className="w-3.5 h-3.5" />},
              {id: 'FLOWCHART', label: 'Flowchart Only', icon: <GitBranch className="w-3.5 h-3.5" />},
              {id: 'SCREENS', label: 'Screens Flow Only', icon: <LayoutGrid className="w-3.5 h-3.5" />},
            ] as Array<{id: FlowViewMode; label: string; icon: React.ReactNode}>
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setViewMode(m.id)}
              className={`royl-btn-press inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full text-xs font-semibold ${
                viewMode === m.id
                  ? 'bg-[#0A4D92] text-white'
                  : 'bg-[#F8F9FA] border border-[#E2E8F0] text-[#475569] hover:text-[#1A2332]'
              }`}
            >
              {m.icon}
              {m.label}
            </button>
          ))}
        </div>
      </section>

      {/* === SECTION A: INTERACTIVE FLOWCHART VIEW === */}
      {(viewMode === 'BOTH' || viewMode === 'FLOWCHART') && (
        <section className="royl-card rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#1A2332] font-heading">
                A. Architecture Flowchart (Nodes, Decisions &amp; Cross-Tab Sync)
              </h3>
              <p className="text-xs text-[#64748B]">
                Click any node to inspect transitions and linked screen artboards, or copy the full diagram as Figma SVG.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy('flowchart', buildAppFlowchartSvg(), 'App Flowchart')}
                className="royl-btn-press h-8 px-3.5 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                {copiedKey === 'flowchart' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                Copy Flowchart SVG
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile('ROYL-App-Flowchart.svg', buildAppFlowchartSvg(), 'image/svg+xml')
                }
                className="royl-btn-press h-8 px-3 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-xs font-semibold text-[#1A2332] inline-flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                .svg
              </button>
            </div>
          </div>

          <div className="p-5 bg-[#F8F9FA] space-y-5">
            {/* Actor Legend */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="px-2.5 py-1 rounded-full bg-[#EBF3FA] text-[#0A4D92]">Customer Portal</span>
              <span className="px-2.5 py-1 rounded-full bg-[#FEF5E3] text-[#92400E]">Owner Console</span>
              <span className="px-2.5 py-1 rounded-full bg-[#E6F4F4] text-[#0D7377]">Deliverer App</span>
              <span className="px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[#1A2332]">System / Decision Gate</span>
            </div>

            {/* 3-Row Flow Lanes */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3.5">
              {APP_FLOW_NODES.map((node) => {
                const selected = node.id === selectedNodeId;
                const edgesOut = APP_FLOW_EDGES.filter((e) => e.from === node.id);
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`royl-btn-press text-left p-4 bg-white border transition-shadow flex flex-col gap-2 ${
                      node.kind === 'decision' ? 'rounded-3xl' : 'rounded-2xl'
                    } ${
                      selected
                        ? 'border-[#0A4D92] ring-2 ring-[#0A4D92]/20 shadow-md'
                        : 'border-[#E2E8F0] hover:border-[#0A4D92]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${actorStyle(
                          node.actor
                        )}`}
                      >
                        {node.step} · {node.actor}
                      </span>
                      <span className="text-[10.5px] font-mono font-bold text-[#64748B]">
                        {node.screenCode}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-[#1A2332] leading-snug">{node.title}</p>
                    <p className="text-[11px] text-[#64748B] leading-snug">{node.subtitle}</p>
                    {edgesOut.length > 0 && (
                      <div className="pt-2 mt-auto border-t border-[#E2E8F0] w-full flex flex-wrap gap-1.5">
                        {edgesOut.map((e) => (
                          <span
                            key={`${e.from}-${e.to}`}
                            className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#0A4D92] bg-[#EBF3FA] px-2 py-0.5 rounded-full"
                          >
                            <ArrowRight className="w-2.5 h-2.5" />
                            {e.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Selected Node Inspector */}
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-[11px] font-semibold text-[#0A4D92]">
                  Selected Node · Step {selectedNode.step} ({selectedNode.actor})
                </p>
                <p className="text-sm font-bold text-[#1A2332]">
                  {selectedNode.title} — {selectedNode.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {outgoingEdges.map((edge) => {
                  const target = APP_FLOW_NODES.find((n) => n.id === edge.to);
                  return (
                    <button
                      key={`${edge.from}-${edge.to}`}
                      type="button"
                      onClick={() => target && setSelectedNodeId(target.id)}
                      className="royl-btn-press h-8 px-3 rounded-full bg-[#EBF3FA] hover:bg-[#DCE9F6] text-xs font-semibold text-[#0A4D92] inline-flex items-center gap-1.5"
                    >
                      <span>{edge.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                      <span>{target?.step}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* === SECTION B: CONNECTED APP SCREENS FLOW (FIGMA CANVAS) === */}
      {(viewMode === 'BOTH' || viewMode === 'SCREENS') && (
        <section className="royl-card rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#1A2332] font-heading">
                B. Connected App Screens Flow (Figma Artboard Canvas)
              </h3>
              <p className="text-xs text-[#64748B]">
                Scroll horizontally to walk through all connected screens in order, or copy the full connected flow canvas into Figma.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center rounded-full bg-[#F8F9FA] border border-[#E2E8F0] p-0.5">
                {[0.8, 1, 1.15].map((z) => (
                  <button
                    key={z}
                    type="button"
                    onClick={() => setScreenScale(z)}
                    className={`h-7 px-2.5 rounded-full text-[11px] font-semibold ${
                      screenScale === z ? 'bg-[#0A4D92] text-white' : 'text-[#475569]'
                    }`}
                  >
                    {Math.round(z * 100)}%
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy('screen-flow', buildConnectedScreenFlowSvg(), 'Connected Screen Flow')
                }
                className="royl-btn-press h-8 px-3.5 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                {copiedKey === 'screen-flow' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                Copy Screen Flow SVG
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    'ROYL-Connected-Screen-Flow.svg',
                    buildConnectedScreenFlowSvg(),
                    'image/svg+xml'
                  )
                }
                className="royl-btn-press h-8 px-3 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-xs font-semibold text-[#1A2332] inline-flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                .svg
              </button>
            </div>
          </div>

          <div
            className="p-6 bg-[#EDF1F5] overflow-x-auto overscroll-contain"
            style={{
              backgroundImage: 'radial-gradient(rgba(100,116,139,0.22) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          >
            <div
              className="inline-flex items-center gap-4 origin-top-left transition-transform duration-200"
              style={{transform: `scale(${screenScale})`}}
            >
              {CONNECTED_FLOW_SEQUENCE.map((item, idx) => {
                const group =
                  STATEFUL_SCREEN_GROUPS.find((g) => g.id === item.groupId) ||
                  STATEFUL_SCREEN_GROUPS[0];
                const state = group.states[item.stateIndex] || group.states[0];
                const svgUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(state.svg)}`;

                return (
                  <React.Fragment key={`${group.id}-${idx}`}>
                    <div className="w-[232px] shrink-0 royl-card rounded-2xl overflow-hidden bg-white">
                      <div className="px-3.5 py-2.5 border-b border-[#E2E8F0] flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold text-[#0A4D92] truncate">
                            {item.step} · {group.role}
                          </p>
                          <p className="text-xs font-bold text-[#1A2332] truncate">{group.title}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(`flow-card-${idx}`, state.svg, `${group.code} Screen`)}
                          className="royl-btn-press w-7 h-7 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[#0A4D92] inline-flex items-center justify-center shrink-0"
                          title="Copy this screen SVG"
                          aria-label={`Copy ${group.title} SVG`}
                        >
                          {copiedKey === `flow-card-${idx}` ? (
                            <Check className="w-3.5 h-3.5 text-[#15803D]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                      <div className="p-2.5 bg-[#F8F9FA] flex items-center justify-center h-[340px]">
                        <img
                          src={svgUrl}
                          alt={`${group.title} — ${state.stateLabel}`}
                          className="max-h-[320px] w-auto object-contain rounded-lg shadow-xs bg-white"
                        />
                      </div>
                    </div>

                    {idx < CONNECTED_FLOW_SEQUENCE.length - 1 && (
                      <div className="flex flex-col items-center justify-center gap-1.5 w-28 shrink-0 text-center">
                        <span className="rounded-full bg-white border border-[#CBD5E1] px-2.5 py-1 text-[10px] font-bold text-[#0A4D92] shadow-xs leading-tight">
                          {item.trigger}
                        </span>
                        <div className="flex items-center w-full px-2">
                          <span className="flex-1 h-0.5 bg-[#0A4D92]" />
                          <ArrowRight className="w-4 h-4 text-[#0A4D92] -ml-1 shrink-0" />
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
