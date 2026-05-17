"use client";

import { useEffect, useRef } from "react";
import { FEATURES } from "@/lib/data";

// ─── Section Header ───────────────────────────────────────────
function SectionHeader() {
    return (
        <div className="mb-10">
            <p
                className="text-xs font-mono tracking-[3px] uppercase mb-3"
                style={{ color: "var(--accent)" }}
            >
                শিক্ষণ পদ্ধতি
            </p>
            <h2
                className="font-bangla font-bold leading-tight mb-4"
                style={{
                    fontSize: "clamp(28px, 4vw, 48px)",
                    color: "var(--text)",
                }}
            >
                কেন আমরা আলাদা?
            </h2>
            <p
                className="font-bangla text-base leading-[1.8] max-w-xl"
                style={{ color: "var(--muted)" }}
            >
                ফিজিক্স মুখস্থ করার বিষয় নয়, বরং বোঝার বিষয়। তাই আমাদের প্রতিটি
                ক্লাসে থাকে সম্পূর্ণ ভিন্নধর্মী পদ্ধতি।
            </p>
        </div>
    );
}

// ─── Single Feature Card ──────────────────────────────────────
function FeatureCard({
    icon,
    title,
    desc,
    color,
    index,
}: {
    icon: string;
    title: string;
    desc: string;
    color: string;
    index: number;
}) {
    const cardRef = useRef<HTMLDivElement>(null);

    // Intersection Observer — fade-up on scroll
    useEffect(() => {
        const el = cardRef.current;
        if (!el) return;

        el.style.opacity = "0";
        el.style.transform = "translateY(28px)";

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
                        el.style.opacity = "1";
                        el.style.transform = "translateY(0)";
                    }, index * 100); // stagger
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
            ref={cardRef}
            className="group relative rounded-2xl p-8 cursor-default overflow-hidden"
            style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
            }}
            onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(-6px)";
                el.style.borderColor = "rgba(109,40,217,0.45)";
                el.style.boxShadow = "0 20px 60px rgba(109,40,217,0.12)";
            }}
            onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(0)";
                el.style.borderColor = "var(--border)";
                el.style.boxShadow = "none";
            }}
        >
            {/* Top gradient line — visible on hover via group */}
            <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                    background:
                        "linear-gradient(90deg, transparent, var(--secondary), transparent)",
                }}
            />

            {/* Icon */}
            <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 ${color}`}
            >
                {icon}
            </div>

            {/* Title */}
            <h3
                className="font-mono font-semibold text-lg mb-3"
                style={{ color: "var(--text)" }}
            >
                {title}
            </h3>

            {/* Description */}
            <p
                className="font-bangla text-sm leading-[1.8]"
                style={{ color: "var(--muted)" }}
            >
                {desc}
            </p>

            {/* Subtle corner glow on hover */}
            <div
                className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                    background: "radial-gradient(circle, rgba(109,40,217,0.12), transparent 70%)",
                }}
            />
        </div>
    );
}

// ─── Features Section ─────────────────────────────────────────
export default function FeaturesSection() {
    return (
        <section
            id="features"
            className="px-[6%] py-12"
            style={{ background: "var(--surface)" }}
        >
            <SectionHeader />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {FEATURES.map((f, i) => (
                    <FeatureCard
                        key={f.title}
                        index={i}
                        icon={f.icon}
                        title={f.title}
                        desc={f.desc}
                        color={f.color}
                    />
                ))}
            </div>

            {/* Bottom quote strip */}
            <div
                className="mt-16 rounded-2xl px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
                style={{
                    background:
                        "linear-gradient(135deg, rgba(59,47,204,0.12), rgba(109,40,217,0.08))",
                    border: "1px solid var(--border)",
                }}
            >
                <span className="text-4xl leading-none select-none" aria-hidden>
                    💡
                </span>
                <p
                    className="font-bangla text-base leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                >
                    আমরা বিশ্বাস করি —{" "}
                    <span
                        className="font-semibold"
                        style={{ color: "var(--text)" }}
                    >
                        ফিজিক্স মুখস্থ করার বিষয় নয়, বরং বোঝার বিষয়।
                    </span>{" "}
                    তাই আমাদের লক্ষ্য শুধু ভালো রেজাল্ট নয়; বরং শিক্ষার্থীদের
                    বিশ্লেষণধর্মী চিন্তাশক্তি ও আত্মবিশ্বাস তৈরি করা।
                </p>
            </div>
        </section>
    );
}