import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  Check,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Plus,
  Play,
  Target,
  Palette,
  Scissors,
  Layers,
  BarChart3,
  Film,
  Mic,
  Sparkles,
  Monitor,
  Settings,
  Phone,
  Map,
  Users,
  Clapperboard,
  TrendingUp,
} from "lucide-react";
import { InlineWidget } from "react-calendly";

// --- Types ---
type WorkCategory = "all" | "lf" | "sf";

interface VideoItem {
  id: string;
  title: string;
  client: string;
  type: string;
  category: "lf" | "sf";
  embedUrl: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

// --- Data ---
const VIDEOS: VideoItem[] = [
  {
    id: "v1",
    title: "Finance With Sharan",
    client: "Finance With Sharan",
    type: "Long-Form · Episode",
    category: "lf",
    embedUrl:
      "https://www.youtube.com/embed/IH16lY2IZhY?rel=0&modestbranding=1&start=95",
  },
  {
    id: "v2",
    title: "New Long-Form Content",
    client: "GodSpeed Media",
    type: "Long-Form · Episode",
    category: "lf",
    embedUrl:
      "https://www.youtube.com/embed/YYscoyMpn_I?rel=0&modestbranding=1",
  },
  {
    id: "v3",
    title: "Finance With Sharan",
    client: "Finance With Sharan",
    type: "Long-Form · Episode",
    category: "lf",
    embedUrl:
      "https://www.youtube.com/embed/Px-cITpMrII?rel=0&modestbranding=1&start=0",
  },
  {
    id: "v4",
    title: "Shashank Udupa",
    client: "Shashank Udupa",
    type: "Long-Form · Episode",
    category: "lf",
    embedUrl:
      "https://www.youtube.com/embed/6xJKBnLTFJw?rel=0&modestbranding=1&start=0",
  },
  {
    id: "v5",
    title: "Serge Gatari",
    client: "Serge Gatari",
    type: "Long-Form · Episode",
    category: "lf",
    embedUrl:
      "https://www.youtube.com/embed/1LDYpFkSxws?rel=0&modestbranding=1&start=6",
  },
  {
    id: "v6",
    title: "Finance With Sharan",
    client: "Finance With Sharan",
    type: "Long-Form · Episode",
    category: "lf",
    embedUrl:
      "https://www.youtube.com/embed/KMYYFMwws74?rel=0&modestbranding=1&start=0",
  },
  {
    id: "v7",
    title: "Short-Form Production",
    client: "GodSpeed Media",
    type: "Short-Form · Production",
    category: "sf",
    embedUrl:
      "https://www.youtube.com/embed/oEHnK4jhnjI?rel=0&modestbranding=1",
  },
  {
    id: "v8",
    title: "Short-Form Production",
    client: "GodSpeed Media",
    type: "Short-Form · Production",
    category: "sf",
    embedUrl:
      "https://www.youtube.com/embed/7rYwAV2i15k?rel=0&modestbranding=1",
  },
  {
    id: "v9",
    title: "Short-Form Production",
    client: "GodSpeed Media",
    type: "Short-Form · Production",
    category: "sf",
    embedUrl:
      "https://www.youtube.com/embed/UnRtreHzYAk?rel=0&modestbranding=1",
  },
  {
    id: "v10",
    title: "Short-Form Production",
    client: "GodSpeed Media",
    type: "Short-Form · Production",
    category: "sf",
    embedUrl:
      "https://www.youtube.com/embed/sI0fhaLF7hA?rel=0&modestbranding=1",
  },
  {
    id: "v11",
    title: "Short-Form Production",
    client: "GodSpeed Media",
    type: "Short-Form · Production",
    category: "sf",
    embedUrl:
      "https://www.youtube.com/embed/XFn-mwn6Zzs?rel=0&modestbranding=1",
  },
  {
    id: "v12",
    title: "Short-Form Production",
    client: "GodSpeed Media",
    type: "Short-Form · Production",
    category: "sf",
    embedUrl:
      "https://www.youtube.com/embed/jzEJerphaZk?rel=0&modestbranding=1",
  },
  {
    id: "v13",
    title: "Short-Form Production",
    client: "GodSpeed Media",
    type: "Short-Form · Production",
    category: "sf",
    embedUrl:
      "https://www.youtube.com/embed/bW_r5ggbRPs?rel=0&modestbranding=1",
  },
  {
    id: "v14",
    title: "Short-Form Production",
    client: "GodSpeed Media",
    type: "Short-Form · Production",
    category: "sf",
    embedUrl:
      "https://www.youtube.com/embed/lefYBwOuibU?rel=0&modestbranding=1",
  },
];

const FAQS: FAQItem[] = [
  {
    question: "What formats do you handle?",
    answer:
      "Podcasts, short-form content, ads, AI videos, motion design, and brand assets. If content is part of your growth strategy, we likely support it.",
  },
  {
    question: "What is the turnaround time?",
    answer:
      "It depends on the format and scope. Most short-form content is delivered within days, while long-form and larger productions follow a defined production schedule agreed upon upfront.",
  },
  {
    question: "How much of my time does this take?",
    answer:
      "Very little. We build our process around reducing your operational involvement. Once workflows are established, our team handles execution while keeping you informed at key decision points.",
  },
  {
    question: "Why not just hire an in-house editor?",
    answer:
      "One editor solves one problem. We provide the expertise, systems, quality control, and redundancy of an entire content operation—without the hiring, management, and overhead.",
  },
  {
    question: "What if I'm not happy with the quality?",
    answer:
      "Every project goes through internal quality control before it reaches you. If something misses the mark, we revise it until it aligns with the agreed creative direction.",
  },
  {
    question: "How do revisions work?",
    answer:
      "Revisions are built into every engagement. We establish clear creative benchmarks upfront to minimize back-and-forth and keep production moving efficiently.",
  },
];

const MARQUEE_VIDEOS = [
  "7rYwAV2i15k",
  "jzEJerphaZk",
  "sI0fhaLF7hA",
  "XFn-mwn6Zzs",
  "UnRtreHzYAk",
  "oEHnK4jhnjI",
  "bW_r5ggbRPs",
  "lefYBwOuibU",
];

// --- Components ---

const Logo = ({
  isLit = true,
  className = "",
  scale = 1,
  isFooter = false,
}: {
  isLit?: boolean;
  className?: string;
  scale?: number;
  isFooter?: boolean;
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 * scale }}
      whileTap={{ scale: 0.95 * scale }}
      style={{ scale }}
      className={`flex flex-col items-center leading-none select-none group cursor-pointer ${className}`}
    >
      <img
        src="/Logo.png"
        alt="GodSpeed Media"
        className={`h-[100px] w-auto object-contain transition-all duration-400 ${isFooter ? "brightness-0 invert opacity-90" : ""}`}
      />
    </motion.div>
  );
};

const Navbar = () => {
  const [isLit, setIsLit] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsLit(true);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 h-[80px] md:h-[95px] z-[800] flex items-center justify-between px-6 md:px-12 transition-all duration-400 border-b bg-bg/95 backdrop-blur-xl border-rule`}
      >
        {/* Left Side Logo */}
        <a
          href="#hero"
          className="flex items-center transition-opacity duration-400 hover:opacity-80"
        >
          <Logo isLit={isLit} className="origin-left" />
        </a>

        {/* Center Pill Menu (Mockup Style) */}
        <div className="hidden md:flex items-center gap-1.5 bg-bg-alt/90 border border-rule/60 px-2 py-1.5 rounded-full shadow-sm absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {["Clients", "Work", "Services", "FAQ"].map((item) => (
            <motion.a
              key={item}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              href={`#${item.toLowerCase()}`}
              className="px-5 py-2 font-sans text-[13.5px] font-bold tracking-tight text-dim hover:text-burgundy hover:bg-black/5 rounded-full transition-all duration-300"
            >
              {item}
            </motion.a>
          ))}
        </div>

        {/* Right Side Actions Button (Mockup Style) */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="#contact"
            className="font-sans text-[13.5px] font-bold text-dim hover:text-burgundy transition-colors hover:bg-black/5 px-4 py-2 rounded-full active:scale-95 duration-300"
          >
            Contact
          </a>
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            href="https://calendly.com/hello-creativesbyrohit/new-meeting-1"
            target="_blank"
            rel="noopener noreferrer"
            className="group font-mono text-[11px] uppercase font-bold tracking-[0.1em] px-7 py-3.5 bg-burgundy hover:bg-dark text-white transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 rounded-sm"
          >
            Book a Call{" "}
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-1 z-[801]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          <span
            className={`block w-6 h-0.5 transition-all ${isLit ? "bg-ink" : "bg-white/80"} ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`}
          ></span>
          <span
            className={`block w-6 h-0.5 transition-all ${isLit ? "bg-ink" : "bg-white/80"} ${isMenuOpen ? "opacity-0" : ""}`}
          ></span>
          <span
            className={`block w-6 h-0.5 transition-all ${isLit ? "bg-ink" : "bg-white/80"} ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          ></span>
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-dark/60 backdrop-blur-sm z-[798] md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="fixed top-[80px] inset-x-0 bg-bg border-b border-rule p-6 flex flex-col gap-4 z-[799] md:hidden shadow-2xl"
            >
              {["Clients", "Work", "Services", "FAQ"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="font-mono text-[12px] tracking-[0.2em] uppercase text-dim py-2 border-b border-rule/50 last:border-0"
                >
                  {item}
                </a>
              ))}
              <a
                href="https://calendly.com/hello-creativesbyrohit/new-meeting-1"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full font-mono text-[12px] uppercase font-bold tracking-[0.1em] px-6 py-4 bg-burgundy hover:bg-dark text-white rounded-sm transition-all flex items-center justify-center gap-2 mt-4"
              >
                Book a Call{" "}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

const Reveal = ({
  children,
  delay = 0,
  y = 26,
  duration = 0.85,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  key?: React.Key;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-16px" }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

const FAQAccordion = ({ item }: { item: FAQItem; key?: React.Key }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-rule last:border-b-0 first:border-t first:border-rule">
      <button
        className="w-full py-8 flex justify-between items-center text-left gap-5 group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-serif text-[19px] md:text-[21px] font-bold text-ink leading-tight group-hover:text-burgundy transition-colors duration-300">
          {item.question}
        </span>
        <div
          className={`w-8 h-8 flex-shrink-0 border flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${isOpen ? "bg-burgundy border-burgundy shadow-sm" : "border-rule bg-bg group-hover:bg-bg-alt group-hover:border-gold"}`}
        >
          <Plus
            className={`w-4 h-4 transition-transform duration-500 ${isOpen ? "rotate-45 text-white" : "text-gold"}`}
          />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-8 font-serif text-[16px] md:text-[17px] text-dim leading-relaxed max-w-[600px]">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [workCategory, setWorkCategory] = useState<WorkCategory>("lf");
  const [shuffledMarquee, setShuffledMarquee] = useState<string[]>([]);

  useEffect(() => {
    // Shuffle the videos on mount
    const shuffled = [...MARQUEE_VIDEOS].sort(() => Math.random() - 0.5);
    // Duplicate for infinite scroll
    setShuffledMarquee([...shuffled, ...shuffled]);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, -150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const filteredVideos = VIDEOS.filter(
    (v) => workCategory === "all" || v.category === workCategory,
  );

  return (
    <div className="min-h-screen bg-bg selection:bg-burgundy selection:text-bg overflow-x-hidden">
      {/* Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-gold z-[1000] origin-left"
        style={{ scaleX }}
      />

      <Navbar />

      {/* HERO */}
      <section
        id="hero"
        className="relative bg-bg flex flex-col items-center justify-start overflow-hidden pt-[150px] md:pt-[180px] pb-[10px] md:pb-[15px] border-b border-rule/30"
      >
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.4]">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(86,20,9,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(86,20,9,0.015)_1px,transparent_1px)] bg-[size:40px_40px] md:bg-[size:60px_60px]"></div>
          <div className="absolute top-[-10%] left-1/4 w-[85vw] h-[60vh] bg-[radial-gradient(ellipse,rgba(86,20,9,0.05),transparent_70%)] pointer-events-none"></div>
        </div>

        <div className="relative z-10 max-w-[1240px] mx-auto px-6 md:px-12 w-full flex flex-col items-center text-center">
          {/* 1. Trusted by 20+ Creators & Brands badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-bg-alt border border-rule text-dim rounded-full text-[12.5px] font-bold shadow-sm mb-6 uppercase tracking-wider"
          >
            <span className="text-gold">★</span>
            <span className="text-rule/60 select-none">|</span>
            <span>Trusted by 20+ Brands & Creators</span>
          </motion.div>

          {/* 2. Headline */}
          <h1 className="font-serif font-black text-[clamp(46px,8vw,84px)] leading-[1.05] tracking-[-0.03em] text-dark w-full max-w-[1240px] mb-6 text-center flex flex-col items-center">
            <span className="w-full text-balance">
              The Team Behind the Top 1%.
            </span>
            <span className="text-burgundy w-full text-balance">
              Without the <em className="italic font-serif">Hiring.</em>
            </span>
          </h1>

          {/* 3. Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-sans text-[17px] md:text-[20px] text-dim max-w-[800px] leading-relaxed mb-10 font-normal text-center mx-auto"
          >
            Get the expertise, systems, and reliability of an in-house content
            team,
            <br className="hidden md:block" />
            without building one.
          </motion.p>

          {/* 4. CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="flex flex-col items-center gap-4 w-full px-4"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-[500px]">
              <a
                href="https://calendly.com/hello-creativesbyrohit/new-meeting-1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto group inline-flex items-center justify-center gap-2 font-mono text-[12px] md:text-[13px] uppercase font-bold tracking-[0.1em] px-8 py-4 bg-burgundy hover:bg-dark text-white rounded-sm shadow-xl shadow-burgundy/10 transition-all duration-300 hover:shadow-2xl hover:shadow-burgundy/20 active:scale-[0.98] hover:-translate-y-0.5"
              >
                Take Post Off My Plate{" "}
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#work"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-mono text-[12px] md:text-[13px] uppercase font-bold tracking-[0.1em] px-8 py-4 border border-rule hover:bg-white text-dark rounded-sm transition-all duration-300 hover:shadow-lg active:scale-[0.98] hover:-translate-y-0.5"
              >
                View Our Work
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PRODUCTIONS IN ACTION VIDEO STRIP */}
      <section className="bg-bg pt-2 pb-10 md:pt-4 md:pb-14 relative overflow-hidden border-b border-rule/30">
        <div className="w-full relative select-none">
          <div className="font-mono text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-dim text-center mb-6">
            Our Productions In Action
          </div>

          <div className="flex overflow-hidden w-full relative">
            {/* Left to right marquee / strip */}
            <motion.div
              animate={{ x: ["-50%", "0%"] }}
              transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
              className="flex items-center gap-5 md:gap-7 w-max pr-5 md:pr-7"
            >
              {[
                "7rYwAV2i15k",
                "jzEJerphaZk",
                "sI0fhaLF7hA",
                "XFn-mwn6Zzs",
                "UnRtreHzYAk",
                "oEHnK4jhnjI",
                "bW_r5ggbRPs",
                "lefYBwOuibU",
                "7rYwAV2i15k",
                "jzEJerphaZk",
                "sI0fhaLF7hA",
                "XFn-mwn6Zzs",
                "UnRtreHzYAk",
                "oEHnK4jhnjI",
                "bW_r5ggbRPs",
                "lefYBwOuibU",
                "7rYwAV2i15k",
                "jzEJerphaZk",
                "sI0fhaLF7hA",
                "XFn-mwn6Zzs",
                "UnRtreHzYAk",
                "oEHnK4jhnjI",
                "bW_r5ggbRPs",
                "lefYBwOuibU",
                "7rYwAV2i15k",
                "jzEJerphaZk",
                "sI0fhaLF7hA",
                "XFn-mwn6Zzs",
                "UnRtreHzYAk",
                "oEHnK4jhnjI",
                "bW_r5ggbRPs",
                "lefYBwOuibU",
              ].map((id, index) => {
                return (
                  <motion.div
                    key={`${id}-${index}`}
                    className="w-[170px] sm:w-[210px] md:w-[230px] aspect-[9/16] flex-shrink-0 rounded-2xl md:rounded-[36px] overflow-hidden border border-rule/50 shadow-lg bg-dark relative group transition-shadow hover:shadow-2xl hover:border-burgundy/40"
                    whileHover={{
                      scale: 1.05,
                      y: -12,
                      zIndex: 100,
                      transition: { duration: 0.25 },
                    }}
                  >
                    <iframe
                      src={`https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&autoplay=1&mute=1&loop=1&playlist=${id}&controls=0`}
                      className="w-full h-full object-cover pointer-events-auto"
                      allow="autoplay; encrypted-media"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-40 group-hover:opacity-10 transition-opacity pointer-events-none" />
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO SCROLLING TICKER */}
      <section className="bg-dark py-10 relative overflow-hidden border-y border-white/5">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-burgundy/30 to-transparent"></div>
        <div className="w-full">
          <div className="font-mono text-[10px] md:text-[11px] tracking-[0.15em] uppercase text-white/30 text-center mb-5">
            Trusted by creators and institutions
          </div>
          <div className="flex items-center border-y border-white/5 overflow-hidden group">
            <motion.div
              animate={{ x: [0, "-50%"] }}
              transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
              className="flex whitespace-nowrap py-4 md:py-4.5"
            >
              {[
                "Finance With Sharan",
                "1% Club Show",
                "Owled Media",
                "Shashank Udupa",
                "Serge Gatari",
                "MESA School",
              ].map((client, i) => (
                <div
                  key={i}
                  className="px-8 md:px-12 font-mono text-[12px] tracking-[0.05em] uppercase text-white/20 border-r border-white/5 last:border-r-0 whitespace-nowrap hover:text-white/45 transition-colors"
                >
                  {client}
                </div>
              ))}
              {[
                "Finance With Sharan",
                "1% Club Show",
                "Owled Media",
                "Shashank Udupa",
                "Serge Gatari",
                "MESA School",
              ].map((client, i) => (
                <div
                  key={`dup-${i}`}
                  className="px-8 md:px-12 font-mono text-[12px] tracking-[0.05em] uppercase text-white/20 border-r border-white/5 last:border-r-0 whitespace-nowrap hover:text-white/45 transition-colors"
                >
                  {client}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* RESULTS / TESTIMONIALS */}
      <section className="bg-[#F3EFEA] py-[120px] border-y border-rule/30 text-ink">
        <div className="max-w-[1240px] mx-auto px-6 md:px-[60px]">
          <Reveal>
            <div className="text-center mb-16">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-burgundy flex items-center justify-center gap-3 mb-6">
                <span className="w-8 h-px bg-burgundy/40"></span>
                RESULTS
                <span className="w-8 h-px bg-burgundy/40"></span>
              </div>
              <h2 className="font-serif font-black text-[clamp(44px,5vw,72px)] leading-[0.95] tracking-[-0.03em] text-ink">
                Hear it directly{" "}
                <em className="text-burgundy italic font-black">
                  from our clients.
                </em>
              </h2>
              <p className="font-sans text-[18px] text-dim mt-6 mb-12">
                Real words. Real work. Side by side.
              </p>
            </div>
          </Reveal>

          <div className="flex flex-col gap-[2px]">
            {/* Featured Testimonials */}
            <Reveal delay={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px] bg-rule/50">
                {/* Sharan */}
                <div className="p-10 md:p-14 lg:p-16 flex flex-col justify-center relative bg-bg">
                  <div className="absolute top-10 left-10 font-serif font-black text-[180px] leading-none text-rule/30 pointer-events-none select-none">
                    “
                  </div>
                  <div className="relative z-10 flex flex-col h-[100%]">
                    <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-gold font-semibold mb-8">
                      FINANCE WITH SHARAN
                    </div>
                    <div className="font-serif text-[clamp(24px,2.2vw,30px)] italic text-ink leading-[1.35] mb-12 text-balance">
                      What started as one editor eventually became the content
                      operation behind everything we published. From hiring and
                      training to systems and quality control, Rohit helped build
                      the foundation that allowed us to scale content
                      consistently across formats.
                    </div>
                    <div className="flex items-center gap-4 mt-auto">
                      <div className="w-12 h-12 rounded-full border border-rule flex items-center justify-center text-[11px] font-mono tracking-[0.15em] text-ink pl-[3px]">
                        SH
                      </div>
                      <div>
                        <div className="font-mono text-[11px] tracking-widest uppercase text-ink font-bold">
                          SHARAN HEGDE
                        </div>
                        <div className="font-serif text-[14px] italic text-dim mt-0.5">
                          Host · Finance With Sharan · 10M+ Audience
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Owled Media */}
                <div className="p-10 md:p-14 lg:p-16 flex flex-col justify-center relative bg-bg">
                  <div className="absolute top-10 left-10 font-serif font-black text-[180px] leading-none text-rule/30 pointer-events-none select-none">
                    “
                  </div>
                  <div className="relative z-10 flex flex-col h-[100%]">
                    <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-gold font-semibold mb-8">
                      OWLED MEDIA
                    </div>
                    <div className="font-serif text-[clamp(24px,2.2vw,30px)] italic text-ink leading-[1.35] mb-12 text-balance">
                      GodSpeed became an extension of our team. Across multiple brands and clients, they consistently delivered the quality, reliability, and operational maturity we needed.
                    </div>
                    <div className="flex items-center gap-4 mt-auto">
                      <div className="w-12 h-12 rounded-full border border-rule flex items-center justify-center text-[11px] font-mono tracking-[0.15em] text-ink">
                        OM
                      </div>
                      <div>
                        <div className="font-mono text-[11px] tracking-widest uppercase text-ink font-bold">
                          LEADERSHIP TEAM
                        </div>
                        <div className="font-serif text-[14px] italic text-dim mt-0.5">
                          Owled Media
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Bottom Row: 3 Text Cards */}
            <Reveal delay={0.3}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-[2px] pt-4">
                {[
                  {
                    quote:
                      "The system they built runs itself. I record, they do everything else. Not once have I had to chase them for a deadline.",
                    initials: "SU",
                    name: "Shashank Udupa",
                    role: "Finance & AI Creator · 447K Instagram",
                  },
                  {
                    quote:
                      "Financial content leaves very little room for error. GodSpeed consistently delivered high-quality edits, fast turnarounds, and a process our team could rely on.",
                    initials: "DZ",
                    name: "Team Dezerv",
                    role: "Wealth Management",
                  },
                  {
                    quote:
                      "As content volume increased, GodSpeed brought the systems, structure, and execution needed to keep quality high while scaling output across formats.",
                    initials: "1%",
                    name: "Team 1% Club",
                    role: "Top Finance Podcast",
                  },
                ].map((testimonial, i) => (
                  <div
                    key={i}
                    className="bg-bg border border-rule/60 p-10 flex flex-col shadow-sm"
                  >
                    <div className="font-serif text-[17px] italic text-ink leading-[1.6] mb-10 flex-grow pr-4">
                      "{testimonial.quote}"
                    </div>
                    <div className="h-px w-full bg-rule/40 mb-6"></div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full border border-rule flex items-center justify-center text-[9px] font-mono tracking-widest text-ink flex-shrink-0">
                        {testimonial.initials}
                      </div>
                      <div>
                        <div className="font-mono text-[10px] tracking-widest uppercase text-ink font-bold">
                          {testimonial.name}
                        </div>
                        <div className="font-sans text-[12px] text-dim mt-0.5 line-clamp-1">
                          {testimonial.role}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="bg-dark py-[140px] relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-burgundy to-transparent"></div>

        <div className="max-w-[1800px] mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-end justify-between gap-10 mb-10">
          <Reveal>
            <div>
              <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-gold mb-4 flex items-center gap-2.5 before:content-[''] before:w-[18px] before:h-px before:bg-gold">
                Our Work
              </div>
              <h2 className="font-serif font-black text-[clamp(48px,5vw,84px)] leading-[0.95] tracking-[-0.03em] text-white">
                Trusted by leading{" "}
                <em className="text-gold italic not-italic">
                  creators and brands.
                </em>
              </h2>
            </div>
          </Reveal>
        </div>

        <div className="max-w-[1800px] mx-auto px-4 md:px-8 mb-8 md:mb-12">
          <div className="flex items-center gap-0.5 border-b border-white/5 pb-6 md:pb-8 overflow-x-auto no-scrollbar">
            <div className="flex gap-1">
              {(["all", "lf", "sf"] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setWorkCategory(cat)}
                  className={`font-mono text-[11px] uppercase font-bold tracking-[0.1em] px-6 py-2.5 transition-all duration-300 whitespace-nowrap rounded-sm hover:-translate-y-0.5 active:scale-95 ${
                    workCategory === cat
                      ? "bg-gold text-dark shadow-[0_4px_15px_rgba(200,164,68,0.25)]"
                      : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {cat === "all"
                    ? "Full Catalogue"
                    : cat === "lf"
                      ? "Long-Form"
                      : "Short-Form"}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-[1800px] mx-auto px-4 md:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1"
          >
            <AnimatePresence mode="popLayout">
              {filteredVideos.map((video) => (
                <motion.div
                  key={video.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col group"
                >
                  <div
                    className={`${video.category === "sf" ? "aspect-[9/16] max-w-[400px] mx-auto" : "aspect-video"} bg-black relative overflow-hidden border border-white/5 transition-colors group-hover:border-gold/30`}
                  >
                    <iframe
                      className="w-full h-full"
                      src={video.embedUrl}
                      title={video.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="py-4 flex items-baseline justify-between gap-3">
                    <span className="font-mono text-[11px] tracking-[0.05em] uppercase text-white/40">
                      {video.client}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.05em] uppercase text-gold/70">
                      {video.type}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* SYSTEM */}
      <section id="system" className="bg-dark-alt py-[100px] relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-burgundy to-transparent"></div>
        <div className="max-w-[1100px] mx-auto px-6 md:px-[60px]">
          <Reveal>
            <div className="max-w-[640px] mb-20">
              <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-gold mb-4 flex items-center gap-2.5 before:content-[''] before:w-[18px] before:h-px before:bg-gold">
                How It Works
              </div>
              <h2 className="font-serif font-black text-[clamp(42px,4.5vw,64px)] leading-[0.95] tracking-[-0.03em] text-white mb-6">
                From brief to published.
                <br />{" "}
                <em className="text-gold italic not-italic">Every time.</em>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-[3px]">
            {[
              {
                num: "01",
                title: "Strategy Call",
                icon: Phone,
                desc: "We understand your content goals, audience, and current production pain points before proposing anything.",
                span: "lg:col-span-2",
              },
              {
                num: "02",
                title: "System Design",
                icon: Map,
                desc: "We map your production workflow — formats, volume, team roles, delivery cadence — before writing a line of content.",
                span: "lg:col-span-2",
              },
              {
                num: "03",
                title: "Team Assembly",
                icon: Users,
                desc: "We assign the right editors, designers, and producers for your format. You meet everyone before we start.",
                span: "lg:col-span-2",
              },
              {
                num: "04",
                title: "First Output",
                icon: Clapperboard,
                desc: "You see real work — not a pitch, not a sample. We produce an actual deliverable from your content and review it together.",
                span: "lg:col-span-3",
              },
              {
                num: "05",
                title: "Scale",
                icon: TrendingUp,
                desc: "We tighten the system based on your feedback and increase output. The machine runs. You just have to create.",
                span: "lg:col-span-3",
              },
            ].map((step, i) => (
              <div
                key={i}
                className={`bg-white/5 p-9 border-l-2 border-transparent transition-all hover:bg-white/10 hover:border-burgundy group ${step.span}`}
              >
                <Reveal delay={i * 0.1}>
                  <div className="flex items-center justify-between mb-8">
                    <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-gold/70">
                      {step.num}
                    </div>
                    <div className="w-12 h-12 rounded-full bg-gold/5 border border-gold/10 flex items-center justify-center group-hover:bg-gold group-hover:text-dark transition-all duration-300 shadow-[0_0_15px_rgba(200,164,68,0)] group-hover:shadow-[0_0_20px_rgba(200,164,68,0.3)]">
                      <step.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="font-serif text-2xl font-bold text-white mb-4 leading-tight tracking-tight">
                    {step.title}
                  </div>
                  <div className="font-sans text-[15px] text-white/40 leading-[1.6]">
                    {step.desc}
                  </div>
                </Reveal>
              </div>
            ))}
          </div>

          <Reveal delay={0.5}>
            <div className="mt-[3px] bg-gold/5 border border-gold/10 border-l-[3px] border-l-burgundy p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <p className="font-sans text-[clamp(17px,1.7vw,20px)] text-white/50 leading-relaxed max-w-[500px]">
                The machine runs.{" "}
                <strong className="text-gold font-semibold">
                  You just have to create.
                </strong>
              </p>
              <a
                href="https://calendly.com/hello-creativesbyrohit/new-meeting-1"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 font-mono text-[12px] md:text-[13px] uppercase font-bold tracking-[0.1em] px-10 py-5 bg-burgundy text-white shadow-lg shadow-burgundy/10 transition-all hover:bg-dark hover:shadow-xl whitespace-nowrap"
              >
                Book a Call{" "}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="bg-bg-alt py-[100px] border-t border-rule/30"
      >
        <div className="max-w-[1240px] mx-auto px-6 md:px-12">
          <Reveal>
            <div className="mb-14 text-center">
              <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-burgundy mb-4 flex items-center justify-center gap-2.5 before:content-[''] before:w-[18px] before:h-px before:bg-burgundy after:content-[''] after:w-[18px] after:h-px after:bg-burgundy">
                OUR SERVICES
              </div>
              <h2 className="font-serif font-black text-[clamp(42px,5vw,72px)] leading-[0.95] tracking-[-0.03em] text-ink">
                Everything Content{" "}
                <em className="text-burgundy italic font-serif">Needs.</em>
              </h2>
              <p className="font-sans text-[16px] md:text-[18px] text-dim max-w-[700px] mx-auto mt-4 leading-relaxed">
                The expertise, systems, and reliability of an in-house content
                team — across every format.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-rule/30 border border-rule/30 overflow-hidden">
            {[
              {
                tag: "END TO END",
                title: "Podcast Operations",
                desc: "From multi-cam setups to final delivery. Perfected post-production workflows tailored for episodic content.",
                icon: Mic,
              },
              {
                tag: "YOUTUBE & MORE",
                title: "Long-Form Content",
                desc: "High-retention storytelling, seamless pacing, and engaging b-roll that keeps audiences watching until the end.",
                icon: Film,
              },
              {
                tag: "CLIPPING & POSTING",
                title: "Short-Form Distribution",
                desc: "Optimizing the best moments for virality and reach across Reels, Shorts, and TikTok with high-conversion hooks.",
                icon: Scissors,
              },
              {
                tag: "SCRIPT TO SCREEN",
                title: "AI Content",
                desc: "Leveraging cutting-edge generative tools to produce scripts, visuals, and voice-overs at unprecedented scale.",
                icon: Sparkles,
              },
              {
                tag: "ANIMATION & VFX",
                title: "Motion Design",
                desc: "Dynamic motion graphics, lower thirds, and complex visual effects that elevate standard video to premium media.",
                icon: Monitor,
              },
              {
                tag: "VISUAL SYSTEMS",
                title: "Brand Identity",
                desc: "Cohesive channel art, thumbnail strategies, and visual languages that ensure brand consistency across platforms.",
                icon: Palette,
              },
            ].map((card, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="bg-bg p-10 md:p-12 lg:p-14 flex flex-col h-full group relative overflow-hidden hover:bg-white transition-colors duration-500">
                  <div className="flex items-center justify-between mb-10">
                    <span className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-burgundy font-semibold">
                      {card.tag}
                    </span>
                    <div className="w-12 h-12 rounded-full border border-rule/50 flex items-center justify-center text-ink group-hover:border-burgundy/30 group-hover:bg-burgundy/5 transition-colors duration-500">
                      <card.icon className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:text-burgundy transition-all duration-500" />
                    </div>
                  </div>
                  <h3 className="font-serif text-[26px] font-bold text-ink leading-tight tracking-tight mb-4 group-hover:text-burgundy transition-colors duration-500">
                    {card.title}
                  </h3>
                  <p className="font-sans text-[15px] text-dim leading-relaxed mt-auto">
                    {card.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK TOGETHER */}
      <section
        id="cooperation"
        className="bg-dark-alt py-[120px] relative overflow-hidden border-t border-white/5"
      >
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-burgundy to-transparent"></div>
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 relative z-10">
          <Reveal>
            <div className="mb-16">
              <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-gold mb-4 flex items-center gap-2.5 before:content-[''] before:w-[18px] before:h-px before:bg-gold">
                HOW WE WORK TOGETHER
              </div>
              <h2 className="font-serif font-black text-[clamp(42px,5vw,72px)] leading-[0.95] tracking-[-0.03em] text-white">
                Three ways to{" "}
                <em className="text-gold italic font-serif">build with us.</em>
              </h2>
              <p className="font-sans text-[18px] text-white/50 mt-6 max-w-[600px]">
                From one-off projects to fully embedded teams.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {[
              {
                tier: "MODEL 01",
                name: "Per Project",
                desc: "A launch, a campaign, a one-off series. Fixed scope. Fixed price.",
                features: [
                  "Ideal for testing the relationship",
                  "No retainer commitment",
                  "Typical: series launches, podcast pilots, content campaigns",
                ],
                buttonText: "Get a Quote →",
                featured: false,
              },
              {
                tier: "MODEL 02",
                name: "Monthly Retainer",
                desc: "Your ongoing post-production engine. Defined monthly output and deliverables",
                features: [
                  "Dedicated team assigned to your brand",
                  "Predictable cost, predictable output",
                  "Our most common engagement model",
                ],
                buttonText: "Get a Quote →",
                featured: true,
              },
              {
                tier: "MODEL 03",
                name: "Embedded Team",
                desc: "We become your post-production department.",
                features: [
                  "Full-time GodSpeed team working in your tools",
                  "Custom staffing and reporting structure",
                  "Operational integration at every level",
                  "Built for creators at significant scale",
                ],
                buttonText: "Get a Quote →",
                featured: false,
              },
            ].map((model, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div
                  className={`p-8 md:p-10 relative flex flex-col justify-between h-full border ${
                    model.featured
                      ? "bg-[#3D0F07] border-gold/30 shadow-[0_16px_48px_rgba(86,20,9,0.5)]"
                      : "bg-[#1C100E] border-white/5"
                  }`}
                >
                  {model.featured && (
                    <div className="absolute top-0 right-8 -translate-y-1/2 bg-gold text-dark font-mono text-[9px] tracking-[0.1em] uppercase px-3.5 py-1.5 font-bold">
                      Most Popular
                    </div>
                  )}

                  <div>
                    <div className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-white/30 mb-5">
                      {model.tier}
                    </div>
                    <h3 className="font-serif text-[28px] font-bold text-white mb-3 tracking-tight">
                      {model.name}
                    </h3>
                    <p className="font-sans text-[14.5px] text-white/50 mb-8 leading-relaxed min-h-[44px]">
                      {model.desc}
                    </p>

                    <div
                      className={`h-px mb-8 ${model.featured ? "bg-white/10" : "bg-white/5"}`}
                    ></div>

                    <ul className="space-y-4 mb-10">
                      {model.features.map((f, j) => (
                        <li
                          key={j}
                          className="font-sans text-[14.5px] text-white/75 pl-6 relative leading-relaxed"
                        >
                          <span className="absolute left-0 top-0.5 font-mono text-[12px] text-gold">
                            ✓
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="https://calendly.com/hello-creativesbyrohit/new-meeting-1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group inline-flex items-center justify-center gap-2 font-sans text-[13.5px] font-bold tracking-tight px-8 py-4 transition-all duration-300 w-full text-center hover:shadow-xl active:scale-[0.98] ${
                      model.featured
                        ? "bg-gold text-dark hover:bg-[#D4A373] shadow-gold/10 hover:shadow-gold/20"
                        : "bg-white text-dark hover:bg-white/90 shadow-white/5 hover:shadow-white/10"
                    }`}
                  >
                    {model.buttonText}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="mt-12 text-center">
              <p className="font-sans text-[14.5px] italic text-white/40 leading-relaxed max-w-[800px] mx-auto">
                Pricing is scoped to format and volume. Book a call — we'll map
                the right structure in the first 10 minutes.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="bg-bg-alt py-[100px] border-t border-burgundy/15"
      >
        <div className="max-w-[1100px] mx-auto px-6 md:px-[60px] grid grid-cols-1 lg:grid-cols-3 gap-20 items-start">
          <Reveal>
            <div className="lg:sticky lg:top-20">
              <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-burgundy mb-5 flex items-center gap-2.5 before:content-[''] before:w-[18px] before:h-px before:bg-burgundy">
                FAQ
              </div>
              <h2 className="font-serif font-black text-[clamp(42px,4vw,56px)] leading-[0.95] tracking-[-0.03em] text-ink mb-6">
                Real questions.{" "}
                <em className="text-burgundy italic font-serif">
                  Honest answers.
                </em>
              </h2>
              <p className="font-sans text-[16px] text-dim leading-relaxed mb-10">
                Anything not covered — book a call. We answer everything in the
                first conversation.
              </p>
              <a
                href="https://calendly.com/hello-creativesbyrohit/new-meeting-1"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 font-mono text-[12px] md:text-[13px] uppercase font-bold tracking-[0.1em] px-10 py-5 bg-burgundy text-white shadow-lg shadow-burgundy/10 transition-all hover:bg-dark hover:shadow-xl"
              >
                Book a Call{" "}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-2 flex flex-col">
            {FAQS.map((faq, i) => (
              <Reveal key={i} delay={0.1 + i * 0.05} y={20}>
                <FAQAccordion item={faq} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        id="cta"
        className="bg-dark py-24 md:py-[180px] px-6 text-center relative overflow-hidden"
      >
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-burgundy to-transparent"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[700px] bg-[radial-gradient(ellipse,rgba(86,20,9,0.25),transparent_70%)] pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif font-black italic text-[clamp(140px,28vw,420px)] text-gold/[0.015] whitespace-nowrap tracking-tighter pointer-events-none leading-none select-none">
          GodSpeed
        </div>

        <div className="relative z-10 max-w-[1000px] mx-auto">
          <Reveal>
            <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-gold mb-12 flex items-center justify-center gap-2.5 before:content-[''] before:w-[18px] before:h-px before:bg-gold after:content-[''] after:w-[18px] after:h-px after:bg-gold">
              READY TO START
            </div>
            <h2 className="font-serif font-black text-[clamp(44px,6.5vw,90px)] leading-[0.95] tracking-[-0.03em] text-white mb-12 max-w-[900px] mx-auto">
              Ready to scale? <br />
              <span className="text-gold block mt-2">Let's talk.</span>
            </h2>
            <p className="font-sans text-[clamp(16px,1.8vw,19px)] text-white/50 leading-relaxed mb-14 max-w-[640px] mx-auto">
              Book a free call with our team below to get started.
            </p>
            <div className="flex flex-col items-center w-full">
              <div className="w-full max-w-[1000px] h-[700px] rounded-2xl overflow-hidden bg-bg relative z-20 shadow-[0_10px_36px_rgba(86,20,9,0.3)]">
                <InlineWidget
                  url="https://calendly.com/hello-creativesbyrohit/new-meeting-1"
                  styles={{ height: "100%", width: "100%" }}
                />
              </div>
              <p className="font-mono text-[11px] tracking-[0.15em] uppercase text-white/20 mt-10">
                GLOBAL SERVICE
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-dark-alt border-t border-burgundy/30 py-12 px-6 md:px-[60px] flex flex-col md:flex-row items-center justify-between gap-8 flex-wrap">
        <div className="flex flex-col items-center md:items-start gap-4">
          <a href="#hero" className="transition-opacity hover:opacity-80">
            <Logo
              isLit={false}
              isFooter={true}
              className="origin-center md:origin-left"
              scale={1.2}
            />
          </a>
          <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-white/20">
            Global Service
          </div>
        </div>
        <div className="flex gap-8 flex-wrap justify-center">
          <a
            href="mailto:hello.creativesbyrohit@gmail.com"
            className="font-mono text-[9.5px] tracking-widest uppercase text-white/20 transition-all duration-300 hover:text-gold hover:-translate-y-0.5 inline-block"
          >
            hello.creativesbyrohit@gmail.com
          </a>
          <a
            href="#services"
            className="font-mono text-[9.5px] tracking-widest uppercase text-white/20 transition-all duration-300 hover:text-gold hover:-translate-y-0.5 inline-block"
          >
            Services
          </a>
          <a
            href="https://calendly.com/hello-creativesbyrohit/new-meeting-1"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[9.5px] tracking-widest uppercase text-white/20 transition-all duration-300 hover:text-gold hover:-translate-y-0.5 inline-block"
          >
            Book a Call
          </a>
        </div>
      </footer>
    </div>
  );
}
