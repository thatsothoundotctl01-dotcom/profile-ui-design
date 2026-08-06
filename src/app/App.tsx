import { useState } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_SECTIONS = [
  "Introduction",
  "Logo",
  "Colors",
  "Typography",
  "Imagery",
  "Voice & Tone",
  "Do's & Don'ts",
  "Applications",
];

const palette = [
  { name: "Obsidian", hex: "#111110", role: "Primary", text: "white" },
  { name: "Ember", hex: "#E84B2A", role: "Accent", text: "white" },
  { name: "Bone", hex: "#F5F4F0", role: "Background", text: "dark" },
  { name: "Chalk", hex: "#FFFFFF", role: "Surface", text: "dark", border: true },
  { name: "Ash", hex: "#888580", role: "Muted", text: "white" },
  { name: "Linen", hex: "#E8E6E1", role: "Secondary", text: "dark" },
];

const typeScale = [
  { label: "Display", size: "72px", weight: "800", family: "Sora", sample: "Bold ideas." },
  { label: "Heading 1", size: "48px", weight: "700", family: "Sora", sample: "Brand clarity." },
  { label: "Heading 2", size: "32px", weight: "600", family: "Sora", sample: "Section title" },
  { label: "Heading 3", size: "24px", weight: "600", family: "Sora", sample: "Subsection label" },
  { label: "Body Large", size: "18px", weight: "400", family: "Inter", sample: "Clear, concise copy that drives action." },
  { label: "Body", size: "16px", weight: "400", family: "Inter", sample: "Supporting body copy for longer passages of text." },
  { label: "Caption", size: "13px", weight: "500", family: "Inter", sample: "Labels, captions, metadata, UI affordances" },
  { label: "Mono", size: "14px", weight: "400", family: "JetBrains Mono", sample: "CODE_VALUE = true;" },
];

const voiceTraits = [
  {
    trait: "Direct",
    description: "We say what we mean. No filler, no hedging. Every sentence earns its place.",
    do: "Start with a free trial today.",
    dont: "Why not consider potentially getting started with us?",
  },
  {
    trait: "Confident",
    description: "We know our craft. We don't over-qualify or apologise for taking a position.",
    do: "This is the fastest way to ship.",
    dont: "This might possibly be one of the faster options.",
  },
  {
    trait: "Human",
    description: "We talk to people, not at them. Warm and real — not corporate, not casual.",
    do: "We built this because we needed it.",
    dont: "Our solution leverages best-in-class synergies.",
  },
];

const dosItems = [
  "Use the primary lockup on clean backgrounds",
  "Maintain clear space equal to the x-height of the wordmark",
  "Scale the logo proportionally at all sizes",
  "Use approved color variants only",
  "Ensure minimum 32px height for digital use",
];

const dontsItems = [
  "Stretch, squish, or distort the logo",
  "Apply drop shadows or effects",
  "Place on clashing or low-contrast backgrounds",
  "Recreate using different typefaces",
  "Use unapproved color combinations",
];

const applications = [
  { label: "Business Card", bg: "#111110", text: "white" },
  { label: "Social Media", bg: "#E84B2A", text: "white" },
  { label: "Email Header", bg: "#F5F4F0", text: "dark" },
  { label: "Presentation", bg: "#E8E6E1", text: "dark" },
];

// ─── Components ───────────────────────────────────────────────────────────────

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <span className="font-['JetBrains_Mono'] text-xs text-[#888580]">{number}</span>
      <span className="flex-1 h-px bg-[rgba(17,17,16,0.12)]" />
      <span className="font-['JetBrains_Mono'] text-xs tracking-[0.15em] uppercase text-[#888580]">
        {children}
      </span>
    </div>
  );
}

function LogoMark({ size = 48, color = "#111110" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <rect width="48" height="48" fill={color} />
      <rect x="12" y="12" width="10" height="10" fill="white" />
      <rect x="26" y="12" width="10" height="10" fill={color === "#111110" ? "#E84B2A" : "white"} />
      <rect x="12" y="26" width="10" height="10" fill="white" opacity="0.5" />
      <rect x="26" y="26" width="10" height="10" fill="white" />
    </svg>
  );
}

function Wordmark({ color = "#111110" }: { color?: string }) {
  return (
    <span
      className="font-['Sora'] font-bold tracking-[-0.03em] select-none"
      style={{ color, fontSize: 28, letterSpacing: "-0.04em" }}
    >
      Straight<span style={{ color: color === "#111110" ? "#E84B2A" : "white" }}>.</span>
    </span>
  );
}

function LogoLockup({ dark = false, size = "md" }: { dark?: boolean; size?: "sm" | "md" | "lg" }) {
  const s = { sm: 28, md: 48, lg: 64 }[size];
  return (
    <div className="flex items-center gap-3">
      <LogoMark size={s} color={dark ? "white" : "#111110"} />
      <Wordmark color={dark ? "white" : "#111110"} />
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeNav, setActiveNav] = useState("Introduction");

  return (
    <div className="min-h-screen bg-[#F5F4F0] font-['Inter'] text-[#111110]">

      {/* ── Top Nav ── */}
      <nav className="fixed top-0 left-0 right-0 z-30 bg-[#F5F4F0]/90 backdrop-blur-md border-b border-[rgba(17,17,16,0.1)]">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <LogoLockup size="sm" />
          <div className="hidden md:flex items-center gap-0.5">
            {NAV_SECTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setActiveNav(s)}
                className={`px-3 py-1.5 text-xs font-medium transition-all rounded-sm ${
                  activeNav === s
                    ? "bg-[#111110] text-white"
                    : "text-[#888580] hover:text-[#111110]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <span className="font-['JetBrains_Mono'] text-xs text-[#888580]">v2.4 — 2026</span>
        </div>
      </nav>

      {/* ── Cover / Hero ── */}
      <section className="bg-[#111110] min-h-screen flex flex-col justify-between pt-14">
        <div className="flex-1 flex flex-col justify-center px-8 md:px-20 py-24">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-end">
              <div className="flex flex-col gap-8">
                <div>
                  <span className="font-['JetBrains_Mono'] text-xs text-[#888580] tracking-[0.2em] uppercase">
                    Brand Guidelines — 2026
                  </span>
                </div>
                <h1
                  className="font-['Sora'] font-extrabold text-white leading-[0.9] tracking-[-0.04em]"
                  style={{ fontSize: "clamp(56px, 10vw, 120px)" }}
                >
                  Brand
                  <br />
                  <span className="text-[#E84B2A]">Identity</span>
                  <br />
                  System.
                </h1>
                <p className="text-[#888580] text-lg max-w-md leading-relaxed">
                  Everything you need to represent our brand with clarity, consistency,
                  and confidence across every medium.
                </p>
              </div>
              <div className="flex flex-col gap-6">
                <div className="border border-[rgba(255,255,255,0.08)] p-8 flex flex-col gap-6">
                  <LogoLockup dark size="lg" />
                  <div className="h-px bg-[rgba(255,255,255,0.08)]" />
                  <p className="font-['JetBrains_Mono'] text-xs text-[#888580] leading-relaxed">
                    Do not alter, recreate, or misuse any element of this brand identity system.
                    Contact the brand team before applying in new contexts.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-0 border border-[rgba(255,255,255,0.08)]">
                  {[
                    { label: "Pages", value: "08" },
                    { label: "Colors", value: "06" },
                    { label: "Typefaces", value: "02" },
                  ].map((s, i) => (
                    <div
                      key={s.label}
                      className={`p-4 flex flex-col gap-1 ${i < 2 ? "border-r border-[rgba(255,255,255,0.08)]" : ""}`}
                    >
                      <span className="font-['Sora'] text-2xl font-bold text-white">{s.value}</span>
                      <span className="font-['JetBrains_Mono'] text-[10px] text-[#888580] uppercase tracking-[0.12em]">
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* page scroll hint */}
        <div className="flex items-center justify-center pb-10 gap-2 text-[#888580]">
          <span className="font-['JetBrains_Mono'] text-xs tracking-[0.1em]">SCROLL TO EXPLORE</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 3v10M4 9l4 4 4-4" stroke="#888580" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </section>

      {/* ── Introduction ── */}
      <section id="Introduction" className="py-24 px-8 md:px-20 border-b border-[rgba(17,17,16,0.1)]">
        <div className="max-w-7xl mx-auto">
          <SectionLabel number="01">Introduction</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16">
            <div>
              <h2 className="font-['Sora'] text-4xl font-bold leading-tight tracking-[-0.02em]">
                Why brand consistency matters.
              </h2>
            </div>
            <div className="flex flex-col gap-6 text-[#555450] leading-relaxed">
              <p>
                A brand is more than a logo or a color palette — it's the total experience
                of interacting with an organisation. Every touchpoint, from a business card
                to a banner ad, should feel unmistakably the same.
              </p>
              <p>
                These guidelines exist to protect that consistency. They give every person
                who works with our brand the tools and rules to represent it correctly —
                whether you're a designer, a developer, or a marketing partner.
              </p>
              <p>
                When in doubt, default to simplicity. Our brand is built on restraint.
              </p>
              <div className="grid grid-cols-3 gap-0 border border-[rgba(17,17,16,0.1)] mt-4">
                {[
                  { label: "Brand promise", value: "Clarity" },
                  { label: "Personality", value: "Direct" },
                  { label: "Emotion", value: "Confident" },
                ].map((item, i) => (
                  <div
                    key={item.label}
                    className={`p-5 ${i < 2 ? "border-r border-[rgba(17,17,16,0.1)]" : ""}`}
                  >
                    <div className="font-['Sora'] text-xl font-bold text-[#111110]">{item.value}</div>
                    <div className="font-['JetBrains_Mono'] text-[10px] text-[#888580] uppercase tracking-[0.12em] mt-1">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Logo ── */}
      <section id="Logo" className="py-24 px-8 md:px-20 border-b border-[rgba(17,17,16,0.1)]">
        <div className="max-w-7xl mx-auto">
          <SectionLabel number="02">Logo System</SectionLabel>

          {/* Primary lockup */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="col-span-2 bg-white border border-[rgba(17,17,16,0.08)] p-16 flex flex-col items-center justify-center gap-12 min-h-[260px]">
              <LogoLockup size="lg" />
              <span className="font-['JetBrains_Mono'] text-[10px] text-[#888580] uppercase tracking-[0.15em]">
                Primary lockup — light
              </span>
            </div>
            <div className="bg-[#111110] p-16 flex flex-col items-center justify-center gap-12 min-h-[260px]">
              <LogoLockup dark size="lg" />
              <span className="font-['JetBrains_Mono'] text-[10px] text-[#888580] uppercase tracking-[0.15em]">
                Primary lockup — dark
              </span>
            </div>
          </div>

          {/* Logo mark variants */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              { bg: "#F5F4F0", label: "On bone", dark: false },
              { bg: "#E84B2A", label: "On accent", dark: true },
              { bg: "#E8E6E1", label: "On linen", dark: false },
              { bg: "#FFFFFF", label: "On white", dark: false, border: true },
            ].map((v) => (
              <div
                key={v.label}
                className={`p-8 flex flex-col items-center justify-center gap-4 min-h-[160px] ${v.border ? "border border-[rgba(17,17,16,0.1)]" : ""}`}
                style={{ backgroundColor: v.bg }}
              >
                <LogoMark size={48} color={v.dark ? "white" : "#111110"} />
                <span
                  className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em]"
                  style={{ color: v.dark ? "rgba(255,255,255,0.5)" : "#888580" }}
                >
                  {v.label}
                </span>
              </div>
            ))}
          </div>

          {/* Clear space */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-[rgba(17,17,16,0.1)] p-8">
              <h3 className="font-['Sora'] font-semibold text-lg mb-4">Clear space</h3>
              <div className="relative flex items-center justify-center border border-dashed border-[rgba(17,17,16,0.2)] p-12 mb-4">
                <div className="absolute top-2 left-2 right-2 bottom-2 border border-[#E84B2A]/20" />
                <LogoLockup size="md" />
              </div>
              <p className="text-sm text-[#888580] leading-relaxed">
                Always maintain a minimum clear space equal to the x-height of the wordmark on all sides.
              </p>
            </div>
            <div className="border border-[rgba(17,17,16,0.1)] p-8">
              <h3 className="font-['Sora'] font-semibold text-lg mb-4">Minimum sizes</h3>
              <div className="flex flex-col gap-5">
                {[
                  { label: "Print minimum", size: "20mm" },
                  { label: "Digital minimum", size: "32px" },
                  { label: "Favicon", size: "16px" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between border-b border-[rgba(17,17,16,0.08)] pb-4">
                    <span className="text-sm text-[#555450]">{s.label}</span>
                    <span className="font-['JetBrains_Mono'] text-sm font-medium">{s.size}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Colors ── */}
      <section id="Colors" className="py-24 px-8 md:px-20 border-b border-[rgba(17,17,16,0.1)]">
        <div className="max-w-7xl mx-auto">
          <SectionLabel number="03">Color Palette</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 mb-16">
            <h2 className="font-['Sora'] text-4xl font-bold leading-tight tracking-[-0.02em]">
              A restrained palette with a single vivid accent.
            </h2>
            <p className="text-[#555450] leading-relaxed self-center">
              Our colors are chosen for clarity and contrast. Obsidian and Bone form the neutral
              backbone. Ember is used sparingly — only to direct attention, signal action, or provide
              brand recognition. Never use more than two colors from the palette in a single layout.
            </p>
          </div>

          {/* Color swatches */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
            {palette.map((color) => (
              <div
                key={color.name}
                className="flex flex-col overflow-hidden"
                style={{ border: color.border ? "1px solid rgba(17,17,16,0.1)" : "none" }}
              >
                <div
                  className="h-40"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="bg-white border border-[rgba(17,17,16,0.08)] border-t-0 p-4 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="font-['Sora'] font-semibold text-base">{color.name}</span>
                    <span className="text-xs text-[#E84B2A] font-medium">{color.role}</span>
                  </div>
                  <span className="font-['JetBrains_Mono'] text-xs text-[#888580]">{color.hex}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Color usage rules */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: "60 — Neutrals",
                desc: "Bone and Chalk dominate. They form the background and surface layer of almost every layout.",
                colors: ["#F5F4F0", "#FFFFFF"],
              },
              {
                title: "30 — Obsidian",
                desc: "Used for all typography, UI borders, navigation, and structural elements.",
                colors: ["#111110"],
              },
              {
                title: "10 — Ember",
                desc: "Reserved for primary CTAs, active states, focus rings, and brand moments only.",
                colors: ["#E84B2A"],
              },
            ].map((rule) => (
              <div key={rule.title} className="border border-[rgba(17,17,16,0.1)] p-6 flex flex-col gap-4">
                <div className="flex gap-2">
                  {rule.colors.map((c) => (
                    <div
                      key={c}
                      className="w-8 h-8 rounded-full"
                      style={{ backgroundColor: c, border: c === "#FFFFFF" ? "1px solid rgba(17,17,16,0.15)" : "none" }}
                    />
                  ))}
                </div>
                <div>
                  <div className="font-['Sora'] font-semibold mb-1">{rule.title}</div>
                  <p className="text-sm text-[#888580] leading-relaxed">{rule.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Typography ── */}
      <section id="Typography" className="py-24 px-8 md:px-20 border-b border-[rgba(17,17,16,0.1)]">
        <div className="max-w-7xl mx-auto">
          <SectionLabel number="04">Typography</SectionLabel>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
            {/* Sora */}
            <div className="border border-[rgba(17,17,16,0.1)] p-8 flex flex-col gap-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-['JetBrains_Mono'] text-xs text-[#888580] uppercase tracking-[0.12em] mb-2">
                    Display & Headings
                  </div>
                  <h3 className="font-['Sora'] text-2xl font-bold">Sora</h3>
                </div>
                <span className="text-xs border border-[rgba(17,17,16,0.1)] px-2 py-1 text-[#888580]">
                  Primary
                </span>
              </div>
              <div className="border-t border-[rgba(17,17,16,0.08)] pt-6">
                <p
                  className="font-['Sora'] leading-tight tracking-[-0.03em] text-[#111110]"
                  style={{ fontSize: 48, fontWeight: 800 }}
                >
                  Aa
                </p>
                <p className="font-['Sora'] text-lg text-[#888580] mt-2">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />
                  abcdefghijklmnopqrstuvwxyz<br />
                  0123456789
                </p>
              </div>
              <div className="flex gap-4 text-sm text-[#888580]">
                {["Light 300", "Regular 400", "SemiBold 600", "Bold 700", "ExtraBold 800"].map((w) => (
                  <span key={w} className="font-['JetBrains_Mono'] text-xs">{w}</span>
                ))}
              </div>
            </div>

            {/* Inter */}
            <div className="border border-[rgba(17,17,16,0.1)] p-8 flex flex-col gap-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-['JetBrains_Mono'] text-xs text-[#888580] uppercase tracking-[0.12em] mb-2">
                    Body & UI
                  </div>
                  <h3 className="font-['Sora'] text-2xl font-bold">Inter</h3>
                </div>
                <span className="text-xs border border-[rgba(17,17,16,0.1)] px-2 py-1 text-[#888580]">
                  Secondary
                </span>
              </div>
              <div className="border-t border-[rgba(17,17,16,0.08)] pt-6">
                <p
                  className="font-['Inter'] leading-tight tracking-[-0.01em] text-[#111110]"
                  style={{ fontSize: 48, fontWeight: 700 }}
                >
                  Aa
                </p>
                <p className="font-['Inter'] text-lg text-[#888580] mt-2">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />
                  abcdefghijklmnopqrstuvwxyz<br />
                  0123456789
                </p>
              </div>
              <div className="flex gap-4 text-sm text-[#888580]">
                {["Light 300", "Regular 400", "Medium 500", "SemiBold 600"].map((w) => (
                  <span key={w} className="font-['JetBrains_Mono'] text-xs">{w}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Type scale */}
          <div className="flex flex-col gap-0 border border-[rgba(17,17,16,0.1)]">
            {typeScale.map((item, i) => (
              <div
                key={item.label}
                className={`flex items-center gap-6 px-6 py-5 ${i < typeScale.length - 1 ? "border-b border-[rgba(17,17,16,0.08)]" : ""}`}
              >
                <div className="w-28 flex-shrink-0">
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#888580] uppercase tracking-[0.1em]">
                    {item.label}
                  </div>
                </div>
                <div className="w-16 flex-shrink-0 font-['JetBrains_Mono'] text-xs text-[#888580]">
                  {item.size}
                </div>
                <div
                  className="flex-1 text-[#111110] truncate"
                  style={{
                    fontFamily: `'${item.family}'`,
                    fontSize: Math.min(parseInt(item.size), 32),
                    fontWeight: parseInt(item.weight),
                    lineHeight: 1.2,
                  }}
                >
                  {item.sample}
                </div>
                <div className="font-['JetBrains_Mono'] text-[10px] text-[#888580] flex-shrink-0">
                  {item.family}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Imagery ── */}
      <section id="Imagery" className="py-24 px-8 md:px-20 border-b border-[rgba(17,17,16,0.1)]">
        <div className="max-w-7xl mx-auto">
          <SectionLabel number="05">Imagery</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 mb-12">
            <h2 className="font-['Sora'] text-4xl font-bold leading-tight tracking-[-0.02em]">
              Real. Considered. Unposed.
            </h2>
            <p className="text-[#555450] leading-relaxed self-center">
              Our photography is documentary in spirit. Authentic moments, natural light, honest
              compositions. We never use stock photos that feel staged. Prefer desaturated tones
              with high contrast. Leave room in the frame for typography.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="col-span-2 row-span-2 bg-[#888580] min-h-[320px] relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&h=640&fit=crop&auto=format"
                alt="Considered workspace with dark moody tones"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#111110]/20" />
              <div className="absolute bottom-4 left-4 font-['JetBrains_Mono'] text-[10px] text-white/60 uppercase tracking-[0.12em]">
                Approved — high contrast, real
              </div>
            </div>
            <div className="bg-[#888580] min-h-[150px] relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=320&fit=crop&auto=format"
                alt="Clean modern workspace"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-[#888580] min-h-[150px] relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=400&h=320&fit=crop&auto=format"
                alt="Focused work detail"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-[#888580] min-h-[150px] relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=320&fit=crop&auto=format"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-[#E8E6E1] min-h-[150px] relative overflow-hidden flex items-center justify-center">
              <div className="text-center p-4">
                <div className="text-[#E84B2A] font-['JetBrains_Mono'] text-xs uppercase tracking-[0.12em] mb-2">
                  Avoid
                </div>
                <p className="text-xs text-[#888580]">
                  Staged, over-lit, or overly filtered stock photography
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: "Tone", value: "High contrast, desaturated" },
              { label: "Composition", value: "Space for typography" },
              { label: "Subject", value: "Authentic, unposed moments" },
            ].map((item, i) => (
              <div
                key={item.label}
                className={`p-6 border border-[rgba(17,17,16,0.1)] flex flex-col gap-2`}
              >
                <span className="font-['JetBrains_Mono'] text-[10px] text-[#888580] uppercase tracking-[0.12em]">
                  {item.label}
                </span>
                <span className="font-['Sora'] font-semibold text-lg">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Voice & Tone ── */}
      <section id="Voice & Tone" className="py-24 px-8 md:px-20 border-b border-[rgba(17,17,16,0.1)]">
        <div className="max-w-7xl mx-auto">
          <SectionLabel number="06">Voice & Tone</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 mb-16">
            <h2 className="font-['Sora'] text-4xl font-bold leading-tight tracking-[-0.02em]">
              How we sound.
            </h2>
            <p className="text-[#555450] leading-relaxed self-center">
              Our voice never changes — it's who we are. Our tone adapts to context.
              We're warmer in community spaces, more precise in documentation,
              but always direct, confident, and human.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {voiceTraits.map((trait) => (
              <div key={trait.trait} className="border border-[rgba(17,17,16,0.1)] grid grid-cols-1 md:grid-cols-[200px_1fr_1fr]">
                <div className="p-6 border-b md:border-b-0 md:border-r border-[rgba(17,17,16,0.1)] flex flex-col justify-center gap-2">
                  <div className="font-['Sora'] text-xl font-bold">{trait.trait}</div>
                  <p className="text-xs text-[#888580] leading-relaxed">{trait.description}</p>
                </div>
                <div className="p-6 border-b md:border-b-0 md:border-r border-[rgba(17,17,16,0.1)] flex flex-col gap-3">
                  <span className="font-['JetBrains_Mono'] text-[10px] text-[#111110] uppercase tracking-[0.15em] flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#111110] rounded-full inline-block" />
                    We write
                  </span>
                  <p className="text-[#555450] text-sm leading-relaxed italic">"{trait.do}"</p>
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <span className="font-['JetBrains_Mono'] text-[10px] text-[#888580] uppercase tracking-[0.15em] flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#888580] rounded-full inline-block" />
                    Not this
                  </span>
                  <p className="text-[#888580] text-sm leading-relaxed line-through italic">"{trait.dont}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Do's & Don'ts ── */}
      <section id="Do's & Don'ts" className="py-24 px-8 md:px-20 border-b border-[rgba(17,17,16,0.1)]">
        <div className="max-w-7xl mx-auto">
          <SectionLabel number="07">Do's & Don'ts</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-[rgba(17,17,16,0.1)]">
              <div className="bg-[#111110] px-6 py-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-white rounded-full" />
                <span className="font-['JetBrains_Mono'] text-xs text-white uppercase tracking-[0.15em]">
                  Do
                </span>
              </div>
              <div className="flex flex-col">
                {dosItems.map((item, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-4 p-5 ${i < dosItems.length - 1 ? "border-b border-[rgba(17,17,16,0.08)]" : ""}`}
                  >
                    <div className="w-5 h-5 bg-[#111110] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M1.5 5l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-sm text-[#555450] leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[rgba(17,17,16,0.1)]">
              <div className="bg-[#E84B2A] px-6 py-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-white rounded-full" />
                <span className="font-['JetBrains_Mono'] text-xs text-white uppercase tracking-[0.15em]">
                  Don't
                </span>
              </div>
              <div className="flex flex-col">
                {dontsItems.map((item, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-4 p-5 ${i < dontsItems.length - 1 ? "border-b border-[rgba(17,17,16,0.08)]" : ""}`}
                  >
                    <div className="w-5 h-5 bg-[#E84B2A] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 2l6 6M8 2L2 8" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-sm text-[#888580] leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Visual do/don't examples */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {[
              { label: "✓ Correct usage", bg: "#111110", ok: true },
              { label: "✗ Wrong background", bg: "#3B82F6", ok: false },
              { label: "✓ On accent", bg: "#E84B2A", ok: true },
              { label: "✗ Distorted", bg: "#F5F4F0", ok: false, distort: true },
            ].map((ex) => (
              <div
                key={ex.label}
                className="flex flex-col overflow-hidden border border-[rgba(17,17,16,0.1)]"
              >
                <div
                  className="flex items-center justify-center py-8 px-4 min-h-[120px]"
                  style={{ backgroundColor: ex.bg }}
                >
                  <div
                    style={{
                      transform: ex.distort ? "scaleX(1.4) scaleY(0.7)" : "none",
                      opacity: ex.ok ? 1 : 0.9,
                    }}
                  >
                    <LogoMark
                      size={40}
                      color={ex.bg === "#F5F4F0" ? "#111110" : "white"}
                    />
                  </div>
                </div>
                <div
                  className={`px-3 py-2 text-xs font-['JetBrains_Mono'] ${
                    ex.ok ? "bg-[#111110] text-white" : "bg-[#E84B2A] text-white"
                  }`}
                >
                  {ex.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Applications ── */}
      <section id="Applications" className="py-24 px-8 md:px-20">
        <div className="max-w-7xl mx-auto">
          <SectionLabel number="08">Applications</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 mb-16">
            <h2 className="font-['Sora'] text-4xl font-bold leading-tight tracking-[-0.02em]">
              The brand in the world.
            </h2>
            <p className="text-[#555450] leading-relaxed self-center">
              Seeing the brand applied consistently across contexts is how trust is built.
              These examples show correct usage across key touch points.
            </p>
          </div>

          {/* Business card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="flex flex-col gap-2">
              <div className="font-['JetBrains_Mono'] text-[10px] text-[#888580] uppercase tracking-[0.15em] mb-2">
                Business card — front
              </div>
              <div
                className="bg-[#111110] p-8 flex flex-col justify-between min-h-[200px] aspect-[1.75/1]"
              >
                <LogoLockup dark size="sm" />
                <div className="text-white">
                  <div className="font-['Sora'] font-semibold">Morgan Hayes</div>
                  <div className="font-['Inter'] text-sm text-[#888580] mt-0.5">Brand Director</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="font-['JetBrains_Mono'] text-[10px] text-[#888580] uppercase tracking-[0.15em] mb-2">
                Business card — back
              </div>
              <div
                className="bg-[#E84B2A] p-8 flex flex-col justify-between min-h-[200px] aspect-[1.75/1]"
              >
                <div className="w-12 h-12">
                  <LogoMark size={48} color="white" />
                </div>
                <div className="text-white/70 font-['JetBrains_Mono'] text-xs">
                  straight.co · +1 415 000 0000
                </div>
              </div>
            </div>
          </div>

          {/* Social / email / presentation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {/* Social post */}
            <div className="flex flex-col gap-2">
              <div className="font-['JetBrains_Mono'] text-[10px] text-[#888580] uppercase tracking-[0.15em] mb-2">
                Social post
              </div>
              <div className="bg-[#111110] p-6 flex flex-col gap-6 aspect-square">
                <LogoMark size={32} color="white" />
                <div className="flex-1 flex items-end">
                  <h3 className="font-['Sora'] text-3xl font-extrabold text-white leading-tight tracking-tight">
                    Design without
                    <br />
                    <span className="text-[#E84B2A]">compromise.</span>
                  </h3>
                </div>
              </div>
            </div>

            {/* Email header */}
            <div className="flex flex-col gap-2">
              <div className="font-['JetBrains_Mono'] text-[10px] text-[#888580] uppercase tracking-[0.15em] mb-2">
                Email header
              </div>
              <div className="border border-[rgba(17,17,16,0.1)] flex flex-col">
                <div className="bg-[#F5F4F0] border-b border-[rgba(17,17,16,0.1)] px-6 py-4 flex items-center justify-between">
                  <LogoLockup size="sm" />
                  <span className="font-['JetBrains_Mono'] text-[10px] text-[#888580]">Mar 2026</span>
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <h4 className="font-['Sora'] font-bold text-lg">Hello, Morgan.</h4>
                  <p className="text-sm text-[#888580] leading-relaxed">
                    Here's what's new this month at Straight. We keep it short.
                  </p>
                  <button className="self-start bg-[#111110] text-white text-xs font-medium px-4 py-2 mt-2">
                    Read more →
                  </button>
                </div>
              </div>
            </div>

            {/* Presentation slide */}
            <div className="flex flex-col gap-2">
              <div className="font-['JetBrains_Mono'] text-[10px] text-[#888580] uppercase tracking-[0.15em] mb-2">
                Presentation slide
              </div>
              <div className="bg-[#E8E6E1] p-6 flex flex-col justify-between aspect-video">
                <div className="flex items-center justify-between">
                  <LogoMark size={28} />
                  <span className="font-['JetBrains_Mono'] text-[10px] text-[#888580]">01 / 12</span>
                </div>
                <div>
                  <div className="w-6 h-0.5 bg-[#E84B2A] mb-3" />
                  <h3 className="font-['Sora'] text-2xl font-bold leading-tight">
                    Q2 Brand Review
                  </h3>
                  <p className="text-sm text-[#888580] mt-1">April — June 2026</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer contact */}
          <div className="border border-[rgba(17,17,16,0.1)] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mt-16">
            <div>
              <h3 className="font-['Sora'] text-xl font-bold mb-1">Questions about the brand?</h3>
              <p className="text-sm text-[#888580]">
                Contact the brand team before applying these guidelines in new contexts.
              </p>
            </div>
            <a
              href="mailto:brand@straight.co"
              className="bg-[#111110] text-white text-sm font-medium px-6 py-3 hover:bg-[#E84B2A] transition-colors whitespace-nowrap"
            >
              brand@straight.co →
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#111110] py-12 px-8 md:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <LogoLockup dark size="sm" />
          <div className="flex flex-col gap-1 text-right">
            <span className="font-['JetBrains_Mono'] text-xs text-[#888580]">
              Brand Identity System v2.4
            </span>
            <span className="font-['JetBrains_Mono'] text-xs text-[#888580]">
              © 2026 Straight. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
