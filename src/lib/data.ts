// ─────────────────────────────────────────────────────────────
//  lib/data.ts  —  All static content for Masud Physics
// ─────────────────────────────────────────────────────────────

export const SITE_INFO = {
  name:     "মাসুদ ফিজিক্স প্রফেশনালস",
  nameEn:   "Masud Physics Professionals",
  tagline:  "একাডেমিক ও অ্যাডমিশন ফিজিক্স শেখার নির্ভরযোগ্য প্ল্যাটফর্ম",
  badge:    "পাবনার সেরা ফিজিক্স প্ল্যাটফর্ম",
  address:  "কলেজ গেট রোড (আদর্শ গার্লস স্কুল সংলগ্ন), পাবনা সদর, পাবনা-৬৬০০",
  phone:    "+8801723756593",
  phoneDisplay: "+880 1723-756593",
  email:    "masudphysics.prof@gmail.com",
  facebook: "http://facebook.com/MasudPhysicsProfessionals",
  youtube:  "https://youtube.com/@masudphysicsprofessionals",
} as const;

export const HERO_STATS = [
  { num: "১০০০+", label: "শিক্ষার্থী" },
  { num: "৫০০+",  label: "ভিডিও" },
  { num: "৯৮%",   label: "সাফল্য" },
] as const;

export const NAV_LINKS = [
  { href: "#about",     label: "আমাদের সম্পর্কে" },
  { href: "#features",  label: "শিক্ষণ পদ্ধতি" },
  { href: "#offerings", label: "কী পাবে" },
] as const;

export type Feature = {
  icon:  string;
  title: string;
  desc:  string;
  color: string; // tailwind bg color for icon wrapper
};

export const FEATURES: Feature[] = [
  {
    icon:  "🧠",
    title: "Concept-based Teaching",
    desc:  "প্রতিটি টপিকের মূল ধারণা পরিষ্কার করে শেখানো হয়, যাতে যেকোনো প্রশ্নে প্রয়োগ করতে পারো।",
    color: "bg-violet-500/15",
  },
  {
    icon:  "🌍",
    title: "Real-life Examples",
    desc:  "বাস্তব জীবনের উদাহরণ দিয়ে ফিজিক্সের প্রতিটি সূত্র ও তত্ত্ব ব্যাখ্যা করা হয়।",
    color: "bg-amber-500/15",
  },
  {
    icon:  "👁️",
    title: "Visual Explanation",
    desc:  "ডায়াগ্রাম, অ্যানিমেশন এবং ভিজ্যুয়াল পদ্ধতিতে জটিল বিষয়গুলো সহজ করে তোলা হয়।",
    color: "bg-pink-500/15",
  },
  {
    icon:  "⚡",
    title: "Smart Problem Solving",
    desc:  "দ্রুত ও স্মার্টভাবে যেকোনো গাণিতিক সমস্যা সমাধানের কৌশল শেখানো হয়।",
    color: "bg-emerald-500/15",
  },
  {
    icon:  "🎨",
    title: "Creative Learning Methods",
    desc:  "সৃজনশীল পদ্ধতিতে পড়ানো হয় যা শিক্ষার্থীদের আগ্রহ ও মনোযোগ ধরে রাখে।",
    color: "bg-cyan-500/15",
  },
  {
    icon:  "🎯",
    title: "Exam-focused Preparation",
    desc:  "HSC ও ভর্তি পরীক্ষার প্যাটার্ন বিশ্লেষণ করে পরীক্ষামুখী প্রস্তুতি নিশ্চিত করা হয়।",
    color: "bg-purple-500/15",
  },
];

export type Offering = {
  label:    string;
  highlight?: boolean; // pink dot for offline exams
};

export const OFFERINGS: Offering[] = [
  { label: "লাইভ ক্লাস" },
  { label: "রেকর্ডেড ভিডিও লেকচার" },
  { label: "ডেইলি শিট ও নোট" },
  { label: "অনলাইন পরীক্ষা" },
  { label: "মডেল টেস্ট" },
  { label: "ভর্তি প্রস্তুতি" },
  { label: "প্রবলেম সলভিং সাপোর্ট" },
  { label: "ক্লাস আপডেট ও নোটিফিকেশন" },
  { label: "অফলাইন এক্সাম — পাবনা",   highlight: true },
  { label: "অফলাইন এক্সাম — কুষ্টিয়া", highlight: true },
];

export const TEACHING_METHODS = [
  { icon: "🔬", label: "Concept-based Teaching" },
  { icon: "🌐", label: "Real-life Examples" },
  { icon: "📊", label: "Visual Explanation" },
  { icon: "💡", label: "Smart Problem Solving Techniques" },
  { icon: "🎨", label: "Creative Learning Methods" },
  { icon: "🎯", label: "Exam-focused Preparation" },
] as const;
