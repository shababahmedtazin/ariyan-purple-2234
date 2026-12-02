import { PrismaHero } from "@/components/ui/prisma-hero";
import { ArcGallery } from "@/src/components/ArcGallery";
import { CaseStudyModal } from "@/src/components/CaseStudyModal";
import {
  BOUNCY_SPRING,
  CARD_SPRING,
  GENTLE_VIEWPORT,
  RevealBlock,
  RevealWords,
  ScrollProgressBar,
} from "@/src/components/MotionPrimitives";
import {
  ARIAN_EMAIL,
  BRAND_LOGOS,
  buildArianMailto,
  CERTIFICATE_DESIGNS,
  CLIENT_TESTIMONIALS,
  PORTFOLIO_PROJECTS,
  PROCESS_STEPS,
  SERVICE_OFFERINGS,
  type BrandLogoItem,
  type CertificateDesignItem,
  type PortfolioProject,
  type ProjectCategory,
} from "@/src/data/portfolio";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowRight, ArrowUpRight, Award, ChevronDown, Mail, Play } from "lucide-react";
import { useState } from "react";

type FilterOption = "All Works" | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All Works",
  "Brands & Logos",
  "Packaging & Labels",
  "Editorial & Stationery",
  "Posters & Events",
];

function logoToProject(
  logo: BrandLogoItem,
  allLogos: BrandLogoItem[],
): PortfolioProject {
  return {
    id: `brand-mark-set-${logo.id}`,
    index: logo.index,
    title: `${logo.name} — Brand Identity`,
    client: logo.subtitle,
    category: "Brands & Logos",
    categories: ["Brands & Logos"],
    year: logo.year,
    image: logo.image,
    lightBg: logo.lightBg,
    gallery: allLogos.map((item) => ({
      src: item.image,
      caption: `${item.name} · ${item.subtitle} — ${item.category}`,
      lightBg: item.lightBg,
    })),
    aspectClass: "aspect-square",
    gridSpanClass: "md:col-span-4",
    deliverables: logo.deliverables,
    summary: logo.description,
    challenge: `Distilling the character of ${logo.name} into a distinctive, memorable mark tailored to its audience.`,
    solution: `Crafted ${logo.category.toLowerCase()} geometry with balanced proportions and clean contrast across print and screen.`,
    outcome: `Ready-to-scale brand mark prepared for packaging, stationery, and digital touchpoints.`,
    recommendedService: logo.recommendedService,
  };
}

function certificateToProject(
  cert: CertificateDesignItem,
  allCertificates: CertificateDesignItem[],
): PortfolioProject {
  return {
    id: `certificate-series-${cert.id}`,
    index: cert.index,
    title: `${cert.title} — Certificate Design`,
    client: cert.institution,
    category: "Editorial & Stationery",
    categories: ["Editorial & Stationery"],
    year: cert.eventPeriod,
    image: cert.image,
    lightBg: true,
    gallery: allCertificates.map((item) => ({
      src: item.image,
      caption: `${item.institution} · ${item.title} (${item.eventPeriod}) — ${item.designStyle}`,
      lightBg: true,
    })),
    aspectClass: "aspect-[4/3]",
    gridSpanClass: "md:col-span-6",
    deliverables: [
      "Certificate Border System",
      "Typography Hierarchy",
      "Institutional Watermark",
      "Print Masters",
    ],
    summary: cert.description,
    challenge:
      "Designing formal academic and competition certificates that feel dignified, legible, and distinct for each event.",
    solution:
      "Created bespoke decorative frames, subtle shield watermarks, and balanced formal typography across five unique certificate styles.",
    outcome: `Produced press-ready certificates used across ${cert.institution} competitions and workshops.`,
    recommendedService: "Editorial & Print",
  };
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All Works");
  const [inlineWorkSetIndex, setInlineWorkSetIndex] = useState(0);
  const [inlineArcSlide, setInlineArcSlide] = useState(0);
  const [modalState, setModalState] = useState<{
    project: PortfolioProject;
    slideIndex: number;
  } | null>(null);
  const [expandedService, setExpandedService] = useState<string>("01");
  const [portraitFailed, setPortraitFailed] = useState(false);

  const visibleProjects =
    activeFilter === "All Works"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) =>
          project.categories.includes(activeFilter),
        );

  const activeInlineProject =
    visibleProjects[inlineWorkSetIndex] ?? visibleProjects[0] ?? PORTFOLIO_PROJECTS[0];

  const defaultMailto = buildArianMailto();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-[#E1E0CC]">
        {/* GPU-composited scroll progress hairline */}
        <ScrollProgressBar />

        {/* Hero Section */}
        <PrismaHero
          brandName="Rezwanur Ariyan"
          headline="Forging Ineffaceable Visuals"
          subtitle="Crafting bold visual identities, tactile packaging, editorial print, and formal certificates that help brands and institutions leave a lasting impression."
          ctaLabel="Start a Project"
          ctaHref={defaultMailto}
          secondaryCtaLabel="Selected Works"
          secondaryCtaHref="#work"
        />

        {/* Editorial Marquee Section Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-t border-b border-white/10 bg-[#08080A] py-3.5"
        >
          <div className="animate-editorial-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-medium tracking-wider text-[#9E9D8D]">
            <span>Selected Works</span>
            <span className="text-[#D4B46A]">·</span>
            <span>Brand Logos</span>
            <span className="text-[#D4B46A]">·</span>
            <span>Packaging &amp; Labels</span>
            <span className="text-[#D4B46A]">·</span>
            <span>Editorial &amp; Stationery</span>
            <span className="text-[#D4B46A]">·</span>
            <span>Certificate Designs</span>
            <span className="text-[#D4B46A]">·</span>
            <span>Posters &amp; Events</span>
            <span className="text-[#D4B46A]">·</span>
            <span>Selected Works</span>
            <span className="text-[#D4B46A]">·</span>
            <span>Brand Logos</span>
            <span className="text-[#D4B46A]">·</span>
            <span>Packaging &amp; Labels</span>
            <span className="text-[#D4B46A]">·</span>
            <span>Editorial &amp; Stationery</span>
            <span className="text-[#D4B46A]">·</span>
            <span>Certificate Designs</span>
            <span className="text-[#D4B46A]">·</span>
            <span>Posters &amp; Events</span>
            <span className="text-[#D4B46A]">·</span>
          </div>
        </div>

        {/* Selected Works Arc Gallery System */}
        <section id="work" className="mx-auto max-w-[1440px] px-6 py-20 sm:py-24 lg:px-10">
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <RevealBlock y={12}>
                <p className="font-serif text-lg italic text-[#D4B46A]">Selected Works</p>
              </RevealBlock>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#E1E0CC] [text-wrap:balance] sm:text-5xl">
                <RevealWords text="Brands, Packaging, Print & Campaigns" />
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter portfolio works by discipline"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#0D0D0F] p-1.5 self-start lg:self-end"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <motion.button
                    key={option}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.93 }}
                    transition={BOUNCY_SPRING}
                    onClick={() => {
                      setActiveFilter(option);
                      setInlineWorkSetIndex(0);
                      setInlineArcSlide(0);
                    }}
                    className={`relative min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B46A] will-change-transform ${
                      isActive
                        ? "text-[#050505]"
                        : "text-[#9E9D8D] hover:text-[#E1E0CC]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="work-filter-active"
                        transition={BOUNCY_SPRING}
                        className="absolute inset-0 rounded-lg bg-[#E1E0CC] will-change-transform"
                      />
                    )}
                    <span className="relative z-10">{option}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {activeInlineProject && (
            <motion.div
              key="inline-arc-stage"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={CARD_SPRING}
              className="mt-10 space-y-6"
            >
              {/* Work Set Selector Strip */}
              <div className="flex flex-wrap items-center gap-2">
                {visibleProjects.map((project, idx) => {
                  const selected = project.id === activeInlineProject.id;
                  return (
                    <motion.button
                      key={project.id}
                      type="button"
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.95 }}
                      transition={BOUNCY_SPRING}
                      onClick={() => {
                        setInlineWorkSetIndex(idx);
                        setInlineArcSlide(0);
                      }}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                        selected
                          ? "border-[#D4B46A] bg-[#D4B46A]/15 text-[#E1E0CC]"
                          : "border-white/10 bg-[#0B0B0D] text-[#9E9D8D] hover:border-white/25 hover:text-[#E1E0CC]"
                      }`}
                    >
                      <span className="font-mono text-[#D4B46A]">{project.index}</span>
                      <span>{project.title.split(" — ")[0]}</span>
                      <span className="font-mono text-[10px] opacity-65">
                        ({project.gallery.length})
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <ArcGallery
                key={activeInlineProject.id}
                items={activeInlineProject.gallery}
                activeIndex={inlineArcSlide}
                onIndexChange={setInlineArcSlide}
                projectTitle={activeInlineProject.title}
              />

              <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#0B0B0D] p-6 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9E9D8D]">
                    <span className="font-mono text-[#D4B46A]">{activeInlineProject.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeInlineProject.client}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeInlineProject.category}</span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#E1E0CC]">
                    {activeInlineProject.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-[#9E9D8D]">
                    {activeInlineProject.summary}
                  </p>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.94 }}
                  transition={BOUNCY_SPRING}
                  onClick={() =>
                    setModalState({
                      project: activeInlineProject,
                      slideIndex: inlineArcSlide,
                    })
                  }
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full bg-[#E1E0CC] px-5 py-2 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#EFEEDC] will-change-transform"
                >
                  <span>
                    {activeInlineProject.categories.includes("Brands & Logos")
                      ? "Brand Showcase"
                      : "Project Details"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </section>

        {/* Brand Marks & Logos Archive */}
        <section
          id="logos"
          className="border-t border-white/10 bg-[#08080A] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <RevealBlock y={12}>
                  <p className="font-serif text-lg italic text-[#D4B46A]">
                    Brand Marks &amp; Logos
                  </p>
                </RevealBlock>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#E1E0CC] [text-wrap:balance] sm:text-5xl">
                  <RevealWords text="Identities Crafted Across Brands & Communities" />
                </h2>
              </div>
              <RevealBlock delay={0.1}>
                <p className="max-w-sm text-sm leading-relaxed text-[#9E9D8D]">
                  Select any brand mark to inspect the full-resolution emblem, typography direction, and design notes.
                </p>
              </RevealBlock>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {BRAND_LOGOS.map((logo, index) => (
                <motion.article
                  key={logo.id}
                  initial={{ opacity: 0, y: 22, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={GENTLE_VIEWPORT}
                  whileHover={{ y: -6, scale: 1.018 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{
                    ...CARD_SPRING,
                    delay: Math.min(index * 0.05, 0.25),
                  }}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B0D] transition-colors duration-200 hover:border-white/25 will-change-transform"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setModalState({
                        project: logoToProject(logo, BRAND_LOGOS),
                        slideIndex: index,
                      })
                    }
                    className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B46A]"
                  >
                    <div
                      className={`flex aspect-[4/3] w-full items-center justify-center overflow-hidden p-8 ${
                        logo.lightBg ? "bg-[#F4F3EB]" : "bg-[#121215]"
                      }`}
                    >
                      <img
                        src={logo.image}
                        alt={`${logo.name} — ${logo.category}`}
                        className="max-h-full max-w-full transform-gpu object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-display text-lg font-semibold tracking-tight text-[#E1E0CC]">
                            {logo.name}
                          </h3>
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#E1E0CC] transition-all duration-200 group-hover:scale-110 group-hover:bg-[#E1E0CC] group-hover:text-[#050505]">
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#9E9D8D]">
                          <span className="font-mono tabular-nums text-[#D4B46A]">
                            {logo.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{logo.subtitle}</span>
                          <span aria-hidden="true">·</span>
                          <span>{logo.category}</span>
                        </div>

                        <p className="mt-3 text-xs leading-relaxed text-[#E1E0CC]/75">
                          {logo.description}
                        </p>
                      </div>
                    </div>
                  </button>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Certificate Designs Showcase */}
        <section
          id="certificates"
          className="mx-auto max-w-[1440px] px-6 py-20 sm:py-24 lg:px-10"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <RevealBlock y={12}>
                <p className="font-serif text-lg italic text-[#D4B46A]">
                  Certificate Designs
                </p>
              </RevealBlock>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#E1E0CC] [text-wrap:balance] sm:text-5xl">
                <RevealWords text="Bespoke Certificates for Newcastle Law Academy" />
              </h2>
            </div>

            <RevealBlock delay={0.1}>
              <div className="flex items-center gap-2 text-xs text-[#9E9D8D]">
                <span className="animate-gentle-breath inline-flex">
                  <Award className="h-4 w-4 text-[#D4B46A]" />
                </span>
                <span>5 Official Event &amp; Workshop Certificate Editions</span>
              </div>
            </RevealBlock>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATE_DESIGNS.map((cert, index) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 22, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={GENTLE_VIEWPORT}
                whileHover={{ y: -6, scale: 1.018 }}
                whileTap={{ scale: 0.97 }}
                transition={{
                  ...CARD_SPRING,
                  delay: Math.min(index * 0.05, 0.25),
                }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B0D] transition-colors duration-200 hover:border-white/25 will-change-transform"
              >
                <button
                  type="button"
                  onClick={() =>
                    setModalState({
                      project: certificateToProject(cert, CERTIFICATE_DESIGNS),
                      slideIndex: index,
                    })
                  }
                  className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B46A]"
                >
                  <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#141418] p-4">
                    <img
                      src={cert.image}
                      alt={`${cert.institution} — ${cert.title} certificate design`}
                      className="max-h-full max-w-full transform-gpu rounded object-contain shadow-lg transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display text-lg font-semibold tracking-tight text-[#E1E0CC]">
                          {cert.title}
                        </h3>
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#E1E0CC] transition-all duration-200 group-hover:scale-110 group-hover:bg-[#E1E0CC] group-hover:text-[#050505]">
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#9E9D8D]">
                        <span className="font-mono tabular-nums text-[#D4B46A]">
                          {cert.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{cert.institution}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{cert.eventPeriod}</span>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-[#E1E0CC]/75">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}

            {/* Interactive Motion Diary Feature Tile in the 6th slot of 3-col grid */}
            <motion.article
              initial={{ opacity: 0, y: 22, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={GENTLE_VIEWPORT}
              whileHover={{ y: -6, scale: 1.018 }}
              transition={{ ...CARD_SPRING, delay: 0.25 }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#131317] via-[#0B0B0D] to-[#17140E] p-7 transition-colors duration-200 hover:border-[#D4B46A]/45 will-change-transform"
            >
              <div>
                <p className="font-mono text-xs text-[#D4B46A]">Motion Print Preview</p>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#E1E0CC]">
                  Udayan UB-18 Diary Flip-Through
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#9E9D8D]">
                  Watch the animated print presentation for Udayan Uchcha Madhyamik Bidyalaya’s Batch 2018 student diary alongside full front, inside, and back layouts.
                </p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.93 }}
                  transition={BOUNCY_SPRING}
                  onClick={() => {
                    const diaryProject = PORTFOLIO_PROJECTS.find(
                      (p) => p.id === "udayan-ub18-diary",
                    );
                    if (diaryProject) {
                      setModalState({ project: diaryProject, slideIndex: 0 });
                    }
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-semibold text-[#E1E0CC] transition-colors hover:bg-[#E1E0CC] hover:text-[#050505] will-change-transform"
                >
                  <Play className="h-3.5 w-3.5 fill-current text-[#D4B46A]" />
                  <span>Open Editorial &amp; Video</span>
                </motion.button>
              </div>
            </motion.article>
          </div>
        </section>

        {/* Services & Creative Capabilities */}
        <section
          id="services"
          className="border-t border-white/10 bg-[#08080A] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-10">
                  <RevealBlock y={12}>
                    <p className="font-serif text-lg italic text-[#D4B46A]">
                      How We Can Work Together
                    </p>
                  </RevealBlock>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#E1E0CC] [text-wrap:balance] sm:text-5xl">
                    <RevealWords text="Thoughtful Design Support for Your Brand" />
                  </h2>

                  <div className="mt-8">
                    <motion.a
                      href={defaultMailto}
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.93 }}
                      transition={BOUNCY_SPRING}
                      className="group inline-flex min-h-[46px] items-center gap-3 rounded-full bg-[#E1E0CC] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-[#050505] transition-colors duration-150 hover:bg-[#EFEEDC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B46A] will-change-transform"
                    >
                      Start a Project
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#050505] transition-transform duration-200 group-hover:scale-110 group-hover:translate-x-0.5">
                        <ArrowRight className="h-4 w-4 text-[#E1E0CC]" />
                      </span>
                    </motion.a>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-white/10 border-t border-b border-white/10 lg:col-span-7">
                {SERVICE_OFFERINGS.map((service, index) => {
                  const isExpanded = expandedService === service.number;
                  return (
                    <motion.div
                      key={service.number}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={GENTLE_VIEWPORT}
                      transition={{ ...CARD_SPRING, delay: index * 0.05 }}
                      className="py-6 sm:py-8"
                    >
                      <motion.button
                        type="button"
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.985 }}
                        transition={BOUNCY_SPRING}
                        onClick={() =>
                          setExpandedService(isExpanded ? "" : service.number)
                        }
                        aria-expanded={isExpanded}
                        className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B46A] will-change-transform"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-6">
                          <span className="font-mono text-sm tabular-nums text-[#D4B46A]">
                            {service.number}.
                          </span>
                          <div>
                            <h3 className="font-display text-xl font-semibold tracking-tight text-[#E1E0CC] sm:text-2xl">
                              {service.title}
                            </h3>
                            <p className="mt-1.5 text-sm text-[#9E9D8D]">{service.tagline}</p>
                          </div>
                        </div>

                        <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#E1E0CC]">
                          <motion.span
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={BOUNCY_SPRING}
                            className="inline-flex"
                          >
                            <ChevronDown className="h-4 w-4" />
                          </motion.span>
                        </span>
                      </motion.button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            key="service-content"
                            initial={{ opacity: 0, y: -10, scale: 0.985 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.985 }}
                            transition={{ type: "spring", stiffness: 360, damping: 26 }}
                            className="mt-6 pl-9 sm:pl-12 will-change-transform"
                          >
                            <p className="text-sm leading-relaxed text-[#E1E0CC]/85">
                              {service.description}
                            </p>

                            <div className="mt-5 grid gap-2 sm:grid-cols-2">
                              {service.deliverables.map((item) => (
                                <div
                                  key={item}
                                  className="flex items-center gap-2.5 text-xs text-[#9E9D8D]"
                                >
                                  <span className="text-[#D4B46A]" aria-hidden="true">
                                    —
                                  </span>
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>

                            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                              <div className="flex items-center gap-3 text-xs text-[#9E9D8D]">
                                <span>
                                  Timeline:{" "}
                                  <strong className="font-medium text-[#E1E0CC]">
                                    {service.timeline}
                                  </strong>
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>
                                  Starting at:{" "}
                                  <strong className="font-medium tabular-nums text-[#E1E0CC]">
                                    {service.startingAt}
                                  </strong>
                                </span>
                              </div>

                              <motion.a
                                href={buildArianMailto(service.title)}
                                whileHover={{ x: 2, scale: 1.04 }}
                                whileTap={{ scale: 0.94 }}
                                transition={BOUNCY_SPRING}
                                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#D4B46A] underline underline-offset-4 transition-colors hover:text-[#E1E0CC] whitespace-nowrap shrink-0 will-change-transform"
                              >
                                Discuss This Scope
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </motion.a>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* About Rezwanur Rahman Arian & Creative Process */}
        <section id="about" className="mx-auto max-w-[1440px] px-6 py-20 sm:py-24 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={GENTLE_VIEWPORT}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={CARD_SPRING}
              className="lg:col-span-5 will-change-transform"
            >
              <div className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D0F] transition-colors duration-200 hover:border-white/25">
                {portraitFailed ? (
                  <div className="flex h-full min-h-[420px] flex-col justify-between p-8">
                    <span className="font-serif text-lg italic text-[#D4B46A]">
                      Studio Portrait
                    </span>
                    <div>
                      <p className="font-display text-3xl font-semibold text-[#E1E0CC]">
                        This is Ariyan
                      </p>
                      <p className="mt-2 text-sm text-[#9E9D8D]">
                        Graphic Designer · Creative Thinker · Visual Storyteller
                      </p>
                    </div>
                  </div>
                ) : (
                  <img
                    src="./assets/ariyan-portrait.jpg"
                    alt="Portrait of Rezwanur Rahman Arian (Ariyan), Graphic Designer and Visual Storyteller"
                    onError={() => setPortraitFailed(true)}
                    className="h-full min-h-[380px] w-full transform-gpu object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                )}
              </div>
            </motion.div>

            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <RevealBlock y={12}>
                  <p className="font-serif text-lg italic text-[#D4B46A]">About</p>
                </RevealBlock>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#E1E0CC] [text-wrap:balance] sm:text-5xl">
                  <RevealWords text="This is Ariyan" />
                </h2>
                <RevealBlock delay={0.12}>
                  <p className="mt-5 text-base leading-relaxed text-[#E1E0CC]/85 sm:text-lg">
                    Rezwanur Rahman Arian — a graphic designer, creative thinker, and visual storyteller. With a love for clear communication and honest craft, Ariyan enjoys working alongside founders, student communities, and brands to shape logos, packaging, print publications, and certificates that feel genuine and lasting.
                  </p>
                </RevealBlock>
              </div>

              {/* Process Subsection */}
              <div id="process" className="mt-12 border-t border-white/10 pt-10">
                <RevealBlock y={12}>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[#E1E0CC]">
                    How a Typical Project Flows
                  </h3>
                </RevealBlock>
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {PROCESS_STEPS.map((step, index) => (
                    <motion.div
                      key={step.number}
                      initial={{ opacity: 0, y: 18, scale: 0.97 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={GENTLE_VIEWPORT}
                      whileHover={{ y: -4, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ ...CARD_SPRING, delay: index * 0.06 }}
                      className="rounded-xl border border-white/10 bg-[#0B0B0D] p-5 transition-colors duration-200 hover:border-white/25 will-change-transform"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono tabular-nums text-[#D4B46A]">
                          {step.number}. {step.title}
                        </span>
                        <span className="text-[#9E9D8D]">{step.duration}</span>
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-[#9E9D8D]">
                        {step.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Client Testimonials */}
        <section
          id="testimonials"
          className="border-t border-white/10 bg-[#08080A] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="max-w-2xl">
              <RevealBlock y={12}>
                <p className="font-serif text-lg italic text-[#D4B46A]">Kind Words</p>
              </RevealBlock>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#E1E0CC] [text-wrap:balance] sm:text-4xl">
                <RevealWords text="Notes from Past Collaborators" />
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {CLIENT_TESTIMONIALS.map((item, index) => (
                <motion.blockquote
                  key={item.id}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={GENTLE_VIEWPORT}
                  whileHover={{ y: -5, scale: 1.015 }}
                  transition={{ ...CARD_SPRING, delay: index * 0.07 }}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0D0F] p-7 transition-colors duration-200 hover:border-white/25 will-change-transform"
                >
                  <p className="text-sm leading-relaxed text-[#E1E0CC]/85">
                    “{item.quote}”
                  </p>

                  <footer className="mt-8 border-t border-white/10 pt-5">
                    <p className="font-display text-base font-semibold text-[#E1E0CC]">
                      {item.author}
                    </p>
                    <p className="mt-0.5 text-xs text-[#9E9D8D]">
                      {item.role} · {item.company}
                    </p>
                  </footer>
                </motion.blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Direct Mailto CTA Section */}
        <section id="inquire" className="mx-auto max-w-[1440px] px-6 py-20 sm:py-28 lg:px-10">
          <RevealBlock y={24}>
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#121215] via-[#0A0A0C] to-[#15120D] p-8 sm:p-12 lg:p-16">
              <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 1.08, 1], opacity: [0.12, 0.24, 0.12] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(212,180,106,0.22)_0%,_transparent_70%)] will-change-transform"
              />
              <div className="relative z-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="font-serif text-xl italic text-[#D4B46A]">
                    Open for New Collaborations
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#E1E0CC] [text-wrap:balance] sm:text-5xl lg:text-6xl">
                    <RevealWords text="Would you like to work together on an upcoming project?" />
                  </h2>
                </div>

                <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
                  <motion.a
                    href={defaultMailto}
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.92 }}
                    transition={BOUNCY_SPRING}
                    className="group inline-flex min-h-[50px] items-center gap-3 rounded-full bg-[#E1E0CC] py-2 pl-7 pr-2 text-sm font-semibold text-[#050505] transition-colors duration-150 hover:bg-[#EFEEDC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B46A] will-change-transform"
                  >
                    Start a Project
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#050505] transition-transform duration-200 group-hover:scale-110 group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4 text-[#E1E0CC]" />
                    </span>
                  </motion.a>

                  <motion.a
                    href={defaultMailto}
                    whileHover={{ scale: 1.04, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={BOUNCY_SPRING}
                    className="inline-flex items-center gap-1.5 pt-1 text-xs text-[#9E9D8D] transition-colors hover:text-[#E1E0CC] will-change-transform"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {ARIAN_EMAIL}
                  </motion.a>
                </div>
              </div>
            </div>
          </RevealBlock>
        </section>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-white/10 bg-[#050505] py-10">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
            <div className="text-xs text-[#9E9D8D]">
              <span className="font-display font-semibold text-[#E1E0CC]">
                Rezwanur Rahman Arian
              </span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>Graphic Designer &amp; Visual Storyteller</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>© 2026 All Rights Reserved</span>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#9E9D8D]">
              {[
                { label: "Works", href: "#work" },
                { label: "Logos", href: "#logos" },
                { label: "Certificates", href: "#certificates" },
                { label: "Services", href: "#services" },
                { label: "About", href: "#about" },
              ].map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  whileHover={{ y: -2, scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  transition={BOUNCY_SPRING}
                  className="inline-block transition-colors hover:text-[#E1E0CC] will-change-transform"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href={defaultMailto}
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={BOUNCY_SPRING}
                className="inline-block text-[#D4B46A] transition-colors hover:text-[#E1E0CC] will-change-transform"
              >
                Start a Project
              </motion.a>
            </div>
          </div>
        </footer>

        {/* Case Study & Certificate Lightbox Modal */}
        <CaseStudyModal
          project={modalState?.project ?? null}
          initialSlideIndex={modalState?.slideIndex ?? 0}
          onClose={() => setModalState(null)}
        />
      </div>
    </MotionConfig>
  );
}
