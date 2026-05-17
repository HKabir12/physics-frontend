"use client";

import { useEffect, useRef } from "react";
import { OFFERINGS } from "@/lib/data";

// ─── Offering Item ────────────────────────────────────────────
function OfferingItem({
  label,
  highlight,
  index,
}: {
  label: string;
  highlight?: boolean;
  index: number;
}) {
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = itemRef.current;
    if (!el) return;

    el.style.opacity = "0";
    el.style.transform = "translateX(-16px)";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
            el.style.opacity = "1";
            el.style.transform = "translateX(0)";
          }, index * 80);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={itemRef}
      className="group flex items-center gap-4 rounded-2xl px-6 py-5 cursor-default"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        transition: "background 0.3s, border-color 0.3s, transform 0.3s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.background = "var(--surface2)";
        el.style.borderColor = highlight
          ? "rgba(236,72,153,0.35)"
          : "rgba(245,158,11,0.25)";
        el.style.transform = "translateX(6px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.background = "var(--surface)";
        el.style.borderColor = "var(--border)";
        el.style.transform = "translateX(0)";
      }}
    >
      {/* Dot */}
      <span
        className="w-2.5 h-2.5 rounded-full flex-shrink-0 transition-transform duration-300 group-hover:scale-125"
        style={{
          background: highlight ? "var(--accent2)" : "var(--accent)",
          boxShadow: highlight
            ? "0 0 8px var(--accent2)"
            : "0 0 8px var(--accent)",
        }}
      />

      {/* Label */}
      <span
        className="font-bangla text-sm font-medium flex-1"
        style={{ color: "var(--text)" }}
      >
        {label}
      </span>

      {/* Offline badge */}
      {highlight && (
        <span
          className="text-[10px] font-mono tracking-wider px-2.5 py-1 rounded-full flex-shrink-0"
          style={{
            background: "rgba(236,72,153,0.1)",
            border: "1px solid rgba(236,72,153,0.3)",
            color: "var(--accent2)",
          }}
        >
          OFFLINE
        </span>
      )}
    </div>
  );
}

// ─── Stats Banner ─────────────────────────────────────────────
function StatsBanner() {
  const stats = [
    { num: "১০+",  label: "সার্ভিস",       icon: "🎁" },
    { num: "২",    label: "অফলাইন লোকেশন", icon: "📍" },
    { num: "২৪/৭", label: "সাপোর্ট",       icon: "💬" },
    { num: "১০০%", label: "কমিটমেন্ট",     icon: "🎯" },
  ];

  return (
    <div
      className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-14 rounded-2xl p-6"
      style={{
        background:
          "linear-gradient(135deg, rgba(59,47,204,0.1), rgba(109,40,217,0.07))",
        border: "1px solid var(--border)",
      }}
    >
      {stats.map((s) => (
        <div key={s.label} className="text-center py-2">
          <div className="text-2xl mb-2">{s.icon}</div>
          <p
            className="font-mono font-bold text-2xl mb-1"
            style={{ color: "var(--accent)" }}
          >
            {s.num}
          </p>
          <p
            className="font-bangla text-xs"
            style={{ color: "var(--muted)" }}
          >
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}

// ─── Offerings Section ────────────────────────────────────────
export default function OfferingsSection() {
  return (
    <section
      id="offerings"
      className="px-[6%] py-12"
      style={{ background: "var(--bg)" }}
    >
      {/* Header */}
      <div className="mb-14">
        <p
          className="text-xs font-mono tracking-[3px] uppercase mb-3"
          style={{ color: "var(--accent)" }}
        >
          সেবাসমূহ
        </p>
        <h2
          className="font-bangla font-bold leading-tight mb-4"
          style={{
            fontSize: "clamp(28px, 4vw, 48px)",
            color: "var(--text)",
          }}
        >
          আমাদের প্ল্যাটফর্মে{" "}
          <span className="gradient-text">যা পাবে</span>
        </h2>
        <p
          className="font-bangla text-base leading-[1.8] max-w-xl"
          style={{ color: "var(--muted)" }}
        >
          শিক্ষার্থীদের সম্পূর্ণ সহায়তার জন্য আমাদের রয়েছে একটি পূর্ণাঙ্গ
          লার্নিং ইকোসিস্টেম — অনলাইন থেকে অফলাইন, সবখানে।
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {OFFERINGS.map((o, i) => (
          <OfferingItem
            key={o.label}
            label={o.label}
            highlight={o.highlight}
            index={i}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-6 mt-6">
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: "var(--accent)", boxShadow: "0 0 8px var(--accent)" }}
          />
          <span className="text-xs font-mono" style={{ color: "var(--muted)" }}>
            অনলাইন সেবা
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: "var(--accent2)", boxShadow: "0 0 8px var(--accent2)" }}
          />
          <span className="text-xs font-mono" style={{ color: "var(--muted)" }}>
            অফলাইন সেবা (পাবনা ও কুষ্টিয়া)
          </span>
        </div>
      </div>

      <StatsBanner />
    </section>
  );
}