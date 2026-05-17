"use client";

import { useEffect, useRef } from "react";
import { TEACHING_METHODS, SITE_INFO } from "@/lib/data";

// ─── Animated counter hook ────────────────────────────────────
function useCountUp(target: number, duration = 1500) {
  const ref = useRef<HTMLSpanElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            el.textContent = String(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = String(target);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return ref;
}

// ─── Animated stat card ───────────────────────────────────────
function StatCard({
  num,
  suffix,
  label,
  icon,
}: {
  num: number;
  suffix: string;
  label: string;
  icon: string;
}) {
  const countRef = useCountUp(num);

  return (
    <div
      className="rounded-2xl p-6 text-center group transition-all duration-300 hover:-translate-y-1"
      style={{
        background: "var(--bg)",
        border: "1px solid var(--border)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(109,40,217,0.4)";
        e.currentTarget.style.boxShadow = "0 12px 40px rgba(109,40,217,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div className="text-2xl mb-3">{icon}</div>
      <p className="font-mono font-bold text-3xl mb-1" style={{ color: "var(--accent)" }}>
        <span ref={countRef}>0</span>
        {suffix}
      </p>
      <p className="font-bangla text-xs" style={{ color: "var(--muted)" }}>
        {label}
      </p>
    </div>
  );
}

// ─── Teaching method row ──────────────────────────────────────
function MethodRow({
  icon,
  label,
  index,
}: {
  icon: string;
  label: string;
  index: number;
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateX(20px)";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
            el.style.opacity = "1";
            el.style.transform = "translateX(0)";
          }, index * 90);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={rowRef}
      className="group flex items-center gap-4 rounded-xl px-5 py-4 cursor-default transition-all duration-300"
      style={{
        background: "var(--surface2)",
        border: "1px solid var(--border)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(245,158,11,0.3)";
        e.currentTarget.style.transform = "translateX(4px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.transform = "translateX(0)";
      }}
    >
      <span
        className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{ background: "var(--surface)" }}
      >
        {icon}
      </span>
      <span className="font-mono text-sm font-medium" style={{ color: "var(--text)" }}>
        {label}
      </span>

      {/* Arrow indicator */}
      <span
        className="ml-auto text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-mono"
        style={{ color: "var(--accent)" }}
      >
        →
      </span>
    </div>
  );
}

// ─── Left: Text content ───────────────────────────────────────
function AboutText() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex flex-col gap-6">
      {/* Label + Title */}
      <div>
        <p
          className="text-xs font-mono tracking-[3px] uppercase mb-3"
          style={{ color: "var(--accent)" }}
        >
          আমাদের সম্পর্কে
        </p>
        <h2
          className="font-bangla font-bold leading-tight mb-6"
          style={{
            fontSize: "clamp(28px, 4vw, 48px)",
            color: "var(--text)",
          }}
        >
          মাসুদ ফিজিক্স
          <br />
          <span className="gradient-text">প্রফেশনালস</span>
        </h2>
      </div>

      {/* Body text */}
      <p
        className="font-bangla text-base leading-[1.9]"
        style={{ color: "var(--muted)" }}
      >
        মাসুদ ফিজিক্স প্রফেশনালস একটি আধুনিক ও কনসেপ্টভিত্তিক ফিজিক্স লার্নিং
        প্ল্যাটফর্ম, যেখানে HSC, ভর্তি পরীক্ষা ও বিভিন্ন প্রতিযোগিতামূলক
        পরীক্ষার শিক্ষার্থীদের সহজ, স্মার্ট ও বাস্তবধর্মী উপায়ে ফিজিক্স
        শেখানো হয়।
      </p>

      <p
        className="font-bangla text-base leading-[1.9]"
        style={{ color: "var(--muted)" }}
      >
        আমাদের লক্ষ্য শুধুমাত্র ভালো রেজাল্ট নিশ্চিত করা নয়; বরং
        শিক্ষার্থীদের বিশ্লেষণধর্মী চিন্তাশক্তি, আত্মবিশ্বাস এবং বাস্তব জ্ঞান
        তৈরি করা।
      </p>

      {/* Belief quote card */}
      <div
        className="relative rounded-2xl px-8 py-6 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, rgba(59,47,204,0.12), rgba(109,40,217,0.08))",
          border: "1px solid var(--border)",
        }}
      >
        {/* Big quote mark */}
        <span
          className="absolute -top-3 left-5 text-8xl leading-none select-none font-serif"
          style={{ color: "rgba(109,40,217,0.2)" }}
          aria-hidden
        >
          "
        </span>
        <p
          className="font-bangla text-lg font-semibold leading-relaxed relative z-10 pt-4"
          style={{ color: "var(--text-secondary)" }}
        >
          ফিজিক্স মুখস্থ করার বিষয় নয়,{" "}
          <span style={{ color: "var(--text)" }}>বরং বোঝার বিষয়।</span>
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard num={1000} suffix="+" label="শিক্ষার্থী"    icon="👨‍🎓" />
        <StatCard num={500}  suffix="+" label="ভিডিও লেকচার" icon="🎬" />
        <StatCard num={98}   suffix="%" label="সাফল্যের হার"  icon="🏆" />
      </div>

      {/* Location pills */}
      <div className="flex flex-wrap gap-3">
        {["📍 পাবনা সদর", "📍 কুষ্টিয়া"].map((loc) => (
          <span
            key={loc}
            className="inline-flex items-center gap-1.5 text-xs font-bangla px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(245,158,11,0.08)",
              border: "1px solid rgba(245,158,11,0.25)",
              color: "var(--accent)",
            }}
          >
            {loc}
          </span>
        ))}
        <a
          href={`tel:${SITE_INFO.phone}`}
          className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full transition-colors duration-200"
          style={{
            background: "rgba(109,40,217,0.08)",
            border: "1px solid var(--border)",
            color: "var(--muted)",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "var(--text)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "var(--muted)")
          }
        >
          📞 {SITE_INFO.phoneDisplay}
        </a>
      </div>
    </div>
  );
}

// ─── Right: Teaching methods list ─────────────────────────────
function MethodsList() {
  return (
    <div className="flex flex-col gap-4">
      <p
        className="text-xs font-mono tracking-[3px] uppercase mb-2"
        style={{ color: "var(--accent)" }}
      >
        আমাদের পদ্ধতি
      </p>

      {TEACHING_METHODS.map((m, i) => (
        <MethodRow key={m.label} icon={m.icon} label={m.label} index={i} />
      ))}

      {/* CTA */}
      <a
        href="#contact"
        className="mt-4 flex items-center justify-center gap-2 py-4 rounded-2xl font-bangla font-semibold text-white text-base transition-all duration-300 hover:-translate-y-1"
        style={{
          background: "linear-gradient(135deg, var(--secondary), var(--violet))",
          boxShadow: "0 8px 28px var(--glow)",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.boxShadow = "0 14px 40px rgba(109,40,217,0.55)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.boxShadow = "0 8px 28px var(--glow)")
        }
      >
        আজই শুরু করো ⚡
      </a>
    </div>
  );
}

// ─── About Section ────────────────────────────────────────────
export default function AboutSection() {
  return (
    <section
      id="about"
      className="px-[6%] py-24"
      style={{ background: "var(--surface)" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <AboutText />
        <MethodsList />
      </div>
    </section>
  );
}