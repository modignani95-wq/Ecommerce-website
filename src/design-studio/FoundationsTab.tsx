import React, {useState} from 'react';
import {Check, Copy, Download} from 'lucide-react';
import roylIconSvg from '../assets/favicon.svg';
import roylIconRaw from '../assets/favicon.svg?raw';
import roylLogoCompactSvg from '../assets/royl-logo-compact.svg';
import roylLogoCompactRaw from '../assets/royl-logo-compact.svg?raw';
import {copyTextSafe, downloadTextFile} from '../utils/format';
import {
  buildAllTokensCss,
  buildAllTokensFigmaJson,
  ROYL_COLOR_TOKENS,
  ROYL_RADII,
  ROYL_SHADOWS,
  ROYL_SPACING,
  ROYL_TYPOGRAPHY_TOKENS,
} from './designSystemData';

interface FoundationsTabProps {
  onNotify: (title: string, detail?: string) => void;
}

export const FoundationsTab: React.FC<FoundationsTabProps> = ({onNotify}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [colorGroup, setColorGroup] = useState<'All' | 'Brand' | 'Neutrals' | 'Semantic'>('All');

  const markCopied = (key: string, title: string, detail?: string) => {
    setCopiedKey(key);
    onNotify(title, detail);
    window.setTimeout(() => setCopiedKey((c) => (c === key ? null : c)), 1600);
  };

  const copyValue = async (key: string, text: string, label: string) => {
    const ok = await copyTextSafe(text);
    if (ok) {
      markCopied(key, `${label} copied`, text.length > 60 ? 'Ready to paste into Figma or CSS.' : text);
    }
  };

  const visibleColors =
    colorGroup === 'All'
      ? ROYL_COLOR_TOKENS
      : ROYL_COLOR_TOKENS.filter((c) => c.group === colorGroup);

  return (
    <div className="space-y-8">
      {/* 1. Brand Marks & Vector Logos */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#1A2332] font-heading">
              Brand Logos &amp; Vector Marks
            </h2>
            <p className="text-xs text-[#64748B]">
              Paste any SVG directly onto your Figma canvas (Ctrl/Cmd + V) as editable vectors.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => copyValue('all-css', buildAllTokensCss(), 'All CSS variables')}
              className="royl-btn-press inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white border border-[#E2E8F0] hover:border-[#0A4D92] text-xs font-semibold text-[#1A2332]"
            >
              {copiedKey === 'all-css' ? <Check className="w-3.5 h-3.5 text-[#15803D]" /> : <Copy className="w-3.5 h-3.5 text-[#0A4D92]" />}
              Copy CSS Tokens
            </button>
            <button
              type="button"
              onClick={() =>
                copyValue(
                  'all-json',
                  JSON.stringify(buildAllTokensFigmaJson(), null, 2),
                  'Figma Variables JSON'
                )
              }
              className="royl-btn-press inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white text-xs font-semibold"
            >
              {copiedKey === 'all-json' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              Copy Figma Tokens JSON
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Compact Lockup */}
          <div className="royl-card rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold text-[#0A4D92]">Primary Compact Lockup · 252×82</span>
              <h3 className="text-sm font-bold text-[#1A2332] mt-0.5">royl-logo-compact.svg</h3>
            </div>
            <div className="h-24 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] flex items-center justify-center p-4">
              <img src={roylLogoCompactSvg} alt="ROYL Supermarket Compact Logo" className="h-12 w-auto object-contain" />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => copyValue('logo-compact', roylLogoCompactRaw, 'Compact Logo SVG')}
                className="royl-btn-press flex-1 h-9 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                {copiedKey === 'logo-compact' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                Copy SVG
              </button>
              <button
                type="button"
                onClick={() => downloadTextFile('royl-logo-compact.svg', roylLogoCompactRaw, 'image/svg+xml')}
                className="royl-btn-press h-9 px-3.5 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-xs font-semibold text-[#1A2332] inline-flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                .svg
              </button>
            </div>
          </div>

          {/* Cart Icon & Favicon */}
          <div className="royl-card rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold text-[#0D7377]">App Icon &amp; Favicon · 69×52</span>
              <h3 className="text-sm font-bold text-[#1A2332] mt-0.5">favicon.svg</h3>
            </div>
            <div className="h-24 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] flex items-center justify-center p-4">
              <img src={roylIconSvg} alt="ROYL Cart Favicon" className="h-12 w-auto object-contain" />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => copyValue('logo-icon', roylIconRaw, 'Favicon Cart SVG')}
                className="royl-btn-press flex-1 h-9 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                {copiedKey === 'logo-icon' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                Copy SVG
              </button>
              <button
                type="button"
                onClick={() => downloadTextFile('royl-favicon.svg', roylIconRaw, 'image/svg+xml')}
                className="royl-btn-press h-9 px-3.5 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-xs font-semibold text-[#1A2332] inline-flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                .svg
              </button>
            </div>
          </div>

          {/* Dark Surface Lockup Treatment */}
          <div className="royl-card rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold text-[#C2410C]">Dark Surface Badge</span>
              <h3 className="text-sm font-bold text-[#1A2332] mt-0.5">Inverse White Pill Treatment</h3>
            </div>
            <div className="h-24 rounded-xl bg-[#0A4D92] flex items-center justify-center p-4">
              <span className="inline-flex items-center justify-center rounded-xl bg-white px-3 py-1.5 shadow-xs">
                <img src={roylLogoCompactSvg} alt="ROYL on Dark" className="h-9 w-auto object-contain" />
              </span>
            </div>
            <p className="text-[11px] text-[#64748B] leading-relaxed">
              Use a white rounded pill (`#FFFFFF`, `12px` radius) when placing the brand mark over Royal Blue or dark backdrops.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Color Tokens */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#1A2332] font-heading">
              Color Palette &amp; Contrast Tokens
            </h2>
            <p className="text-xs text-[#64748B]">
              Click any swatch hex or CSS variable to copy directly into Figma or Tailwind.
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {(['All', 'Brand', 'Neutrals', 'Semantic'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setColorGroup(g)}
                className={`royl-btn-press h-8 px-3.5 rounded-full text-xs font-semibold ${
                  colorGroup === g
                    ? 'bg-[#0A4D92] text-white'
                    : 'bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#1A2332]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {visibleColors.map((token) => (
            <article key={token.id} className="royl-card rounded-2xl p-3 flex flex-col gap-3">
              <div
                className="h-20 rounded-xl border border-black/10 p-3 flex items-end justify-between"
                style={{backgroundColor: token.hex}}
              >
                <span
                  className={`text-xs font-mono font-semibold px-2 py-0.5 rounded-md ${
                    token.onDark ? 'bg-black/25 text-white' : 'bg-white/85 text-[#1A2332]'
                  }`}
                >
                  {token.hex}
                </span>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    token.onDark ? 'bg-white/20 text-white' : 'bg-black/5 text-[#1A2332]'
                  }`}
                >
                  {token.group}
                </span>
              </div>

              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#1A2332]">{token.name}</h3>
                  <span className="text-[10.5px] font-semibold text-[#0D7377] bg-[#E6F4F4] px-2 py-0.5 rounded-full whitespace-nowrap">
                    {token.contrastNote}
                  </span>
                </div>
                <p className="text-[11px] text-[#64748B] leading-relaxed">{token.role}</p>
              </div>

              <div className="flex items-center gap-1.5 pt-1 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => copyValue(`hex-${token.id}`, token.hex, `${token.name} Hex`)}
                  className="royl-btn-press flex-1 h-8 rounded-lg bg-[#F8F9FA] hover:bg-[#EBF3FA] text-[11px] font-mono font-semibold text-[#1A2332] inline-flex items-center justify-center gap-1"
                >
                  {copiedKey === `hex-${token.id}` ? <Check className="w-3 h-3 text-[#15803D]" /> : <Copy className="w-3 h-3 text-[#64748B]" />}
                  {token.hex}
                </button>
                <button
                  type="button"
                  onClick={() => copyValue(`var-${token.id}`, `var(${token.cssVar})`, `${token.name} CSS Var`)}
                  className="royl-btn-press flex-1 h-8 rounded-lg bg-[#F8F9FA] hover:bg-[#EBF3FA] text-[11px] font-mono font-semibold text-[#0A4D92] inline-flex items-center justify-center gap-1 truncate px-2"
                  title={token.cssVar}
                >
                  {copiedKey === `var-${token.id}` ? <Check className="w-3 h-3 text-[#15803D]" /> : <Copy className="w-3 h-3" />}
                  CSS Var
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Typography Scale */}
      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-bold text-[#1A2332] font-heading">Typography Scale</h2>
          <p className="text-xs text-[#64748B]">
            Display headings in Montserrat/Poppins, UI body and tabular prices in Inter, coordinates &amp; IDs in JetBrains Mono.
          </p>
        </div>

        <div className="royl-card rounded-2xl divide-y divide-[#E2E8F0] overflow-hidden">
          {ROYL_TYPOGRAPHY_TOKENS.map((t) => (
            <div
              key={t.id}
              className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#F8F9FA]/70 transition-colors"
            >
              <div className="lg:w-64 shrink-0 space-y-0.5">
                <p className="text-xs font-bold text-[#0A4D92]">{t.role}</p>
                <p className="text-[11px] text-[#64748B] font-mono tabular-nums">
                  {t.family} · {t.size} · {t.weight}
                </p>
              </div>

              <div className="flex-1 min-w-0">
                <p
                  className="text-[#1A2332] truncate"
                  style={{
                    fontFamily:
                      t.id === 'mono-code'
                        ? 'var(--font-mono)'
                        : t.id.startsWith('display') || t.id.startsWith('heading')
                          ? 'var(--font-display)'
                          : 'var(--font-sans)',
                    fontSize: t.id === 'display-hero' ? '22px' : t.id === 'heading-h1' ? '18px' : '14px',
                    fontWeight: t.weight.includes('800') ? 800 : t.weight.includes('700') ? 700 : 500,
                    fontVariantNumeric: t.id === 'numeric-price' ? 'tabular-nums' : undefined,
                  }}
                >
                  {t.sample}
                </p>
              </div>

              <button
                type="button"
                onClick={() => copyValue(`type-${t.id}`, t.css, `${t.role} CSS`)}
                className="royl-btn-press self-start lg:self-center h-8 px-3 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] hover:border-[#0A4D92] text-[11px] font-semibold text-[#1A2332] inline-flex items-center gap-1.5 shrink-0"
              >
                {copiedKey === `type-${t.id}` ? <Check className="w-3.5 h-3.5 text-[#15803D]" /> : <Copy className="w-3.5 h-3.5 text-[#0A4D92]" />}
                Copy CSS
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Concentric Radii, Spacing & Elevation */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="royl-card rounded-2xl p-5 space-y-4">
          <div>
            <h2 className="text-base font-bold text-[#1A2332] font-heading">
              Concentric Radii &amp; Spacing Scale
            </h2>
            <p className="text-xs text-[#64748B]">
              Outer card radius equals inner radius plus padding (20px outer = 10px padding + 10px inner).
            </p>
          </div>
          <div className="space-y-2.5">
            {ROYL_RADII.map((r) => (
              <div key={r.name} className="flex items-center justify-between gap-3 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] p-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-9 h-9 bg-[#EBF3FA] border-2 border-[#0A4D92] shrink-0"
                    style={{borderRadius: r.value}}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#1A2332]">{r.name}</p>
                    <p className="text-[11px] text-[#64748B] truncate">{r.usage}</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-[#0A4D92] tabular-nums shrink-0">
                  {r.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="royl-card rounded-2xl p-5 space-y-4">
          <div>
            <h2 className="text-base font-bold text-[#1A2332] font-heading">
              Spacing &amp; Surface Shadows
            </h2>
            <p className="text-xs text-[#64748B]">
              4px base grid and single-declaration layered hairline shadows.
            </p>
          </div>
          <div className="space-y-2">
            {ROYL_SPACING.map((s) => (
              <div key={s.name} className="flex items-center gap-3 text-xs">
                <span className="w-20 font-mono font-semibold text-[#1A2332] shrink-0">
                  {s.px}px
                </span>
                <span
                  className="h-2.5 rounded-full bg-[#0A4D92]"
                  style={{width: `${Math.max(12, s.px * 2.5)}px`}}
                />
                <span className="text-[11px] text-[#64748B] truncate">{s.usage}</span>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-[#E2E8F0] space-y-2.5">
            {ROYL_SHADOWS.map((sh) => (
              <div
                key={sh.name}
                className="rounded-xl bg-white p-3 flex items-center justify-between gap-2"
                style={{boxShadow: sh.css}}
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#1A2332]">{sh.name}</p>
                  <p className="text-[11px] text-[#64748B] truncate">{sh.usage}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(`sh-${sh.name}`, `box-shadow: ${sh.css};`, sh.name)}
                  className="royl-btn-press h-7 px-2.5 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[11px] font-semibold text-[#0A4D92] shrink-0"
                >
                  Copy
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
