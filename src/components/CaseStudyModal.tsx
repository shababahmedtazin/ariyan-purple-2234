import { ArcGallery } from "@/src/components/ArcGallery";
import { BOUNCY_SPRING, MODAL_SPRING } from "@/src/components/MotionPrimitives";
import { buildArianMailto, type PortfolioProject } from "@/src/data/portfolio";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers, Play, X } from "lucide-react";
import { useEffect, useState } from "react";

interface CaseStudyModalProps {
  project: PortfolioProject | null;
  initialSlideIndex?: number;
  onClose: () => void;
}

export function CaseStudyModal({
  project,
  initialSlideIndex = 0,
  onClose,
}: CaseStudyModalProps) {
  const [activeIndex, setActiveIndex] = useState(initialSlideIndex);
  const [showVideo, setShowVideo] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setActiveIndex(initialSlideIndex);
    setShowVideo(false);
    setImageError(false);
  }, [project?.id, initialSlideIndex]);

  const gallery =
    project?.gallery && project.gallery.length > 0
      ? project.gallery
      : project?.image
        ? [{ src: project.image, caption: project.title, lightBg: project.lightBg }]
        : [];

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && gallery.length > 1) {
        setShowVideo(false);
        setImageError(false);
        setActiveIndex((prev) => (prev + 1) % gallery.length);
      } else if (event.key === "ArrowLeft" && gallery.length > 1) {
        setShowVideo(false);
        setImageError(false);
        setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose, gallery.length]);

  const handleSelectSlide = (index: number) => {
    setShowVideo(false);
    setImageError(false);
    setActiveIndex(index);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={MODAL_SPRING}
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0C0C0E] text-[#E1E0CC] will-change-transform"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky modal header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0C0C0E]/95 px-6 py-4 backdrop-blur-sm">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#9E9D8D]">
                <span className="font-mono tabular-nums text-[#D4B46A]">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{project.client}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{project.year}</span>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 90 }}
                whileTap={{ scale: 0.88 }}
                transition={BOUNCY_SPRING}
                onClick={onClose}
                aria-label="Close project preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#E1E0CC] transition-colors duration-150 hover:bg-[#E1E0CC] hover:text-[#050505] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B46A] will-change-transform"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            <div className="p-6 sm:p-8">
              {/* Media Switcher when Project Includes Motion Video */}
              {project.video && (
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#121216] p-1">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      transition={BOUNCY_SPRING}
                      onClick={() => setShowVideo(false)}
                      className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-medium transition-colors ${
                        !showVideo
                          ? "bg-[#E1E0CC] text-[#050505]"
                          : "text-[#9E9D8D] hover:text-[#E1E0CC]"
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Arc Prints ({gallery.length})</span>
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      transition={BOUNCY_SPRING}
                      onClick={() => setShowVideo(true)}
                      className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-medium transition-colors ${
                        showVideo
                          ? "bg-[#D4B46A] text-[#050505]"
                          : "text-[#9E9D8D] hover:text-[#E1E0CC]"
                      }`}
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>Motion Video</span>
                    </motion.button>
                  </div>
                </div>
              )}

              {/* Draggable Arc Carousel or Video Showcase */}
              <div className="mb-7">
                {showVideo && project.video ? (
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                    <motion.video
                      key="modal-video"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2 }}
                      src={project.video}
                      controls
                      autoPlay
                      playsInline
                      className="max-h-[460px] w-full bg-black object-contain"
                    />
                    <div className="border-t border-white/10 bg-[#0A0A0C] px-5 py-3 text-xs text-[#9E9D8D]">
                      Motion Preview — Diary Layout Showcase
                    </div>
                  </div>
                ) : gallery.length > 0 && !imageError ? (
                  <ArcGallery
                    items={gallery}
                    activeIndex={activeIndex}
                    onIndexChange={handleSelectSlide}
                    projectTitle={project.title}
                  />
                ) : (
                  <div className="flex min-h-[300px] flex-col justify-between rounded-xl border border-white/10 bg-gradient-to-br from-[#16161A] via-[#0E0E10] to-[#1A1814] p-8 sm:p-12">
                    <span className="font-mono text-xs tracking-widest text-[#D4B46A]">
                      SPECIMEN {project.index}
                    </span>
                    <div>
                      <p className="font-serif text-4xl italic text-[#E1E0CC] sm:text-5xl">
                        {project.title}
                      </p>
                      <p className="mt-3 max-w-xl text-sm text-[#9E9D8D]">
                        {project.summary}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <motion.h2
                id="case-study-title"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 24, delay: 0.06 }}
                className="font-display text-3xl font-semibold tracking-tight text-[#E1E0CC] sm:text-4xl"
              >
                {project.title}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 24, delay: 0.12 }}
                className="mt-3 text-base leading-relaxed text-[#E1E0CC]/80"
              >
                {project.summary}
              </motion.p>

              <div className="mt-6 border-t border-white/10 pt-5 text-xs text-[#9E9D8D]">
                <span className="font-medium text-[#E1E0CC]">Deliverables: </span>
                {project.deliverables.join(" · ")}
              </div>

              <div className="mt-8 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-3">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24, delay: 0.15 }}
                >
                  <h3 className="text-xs font-semibold tracking-wide text-[#D4B46A]">
                    01. Context
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#E1E0CC]/80">
                    {project.challenge}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24, delay: 0.21 }}
                >
                  <h3 className="text-xs font-semibold tracking-wide text-[#D4B46A]">
                    02. Approach
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#E1E0CC]/80">
                    {project.solution}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24, delay: 0.27 }}
                >
                  <h3 className="text-xs font-semibold tracking-wide text-[#D4B46A]">
                    03. Result
                  </h3>
                  <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#E1E0CC]">
                    {project.outcome}
                  </p>
                </motion.div>
              </div>

              <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                <p className="text-sm text-[#9E9D8D]">
                  Interested in something similar for your project?
                </p>
                <motion.a
                  href={buildArianMailto(project.recommendedService, project.title)}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.93 }}
                  transition={BOUNCY_SPRING}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E1E0CC] px-6 py-2.5 text-sm font-semibold text-[#050505] transition-colors duration-150 hover:bg-[#EFEEDC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B46A] will-change-transform"
                >
                  Send an Email
                  <ArrowUpRight className="h-4 w-4" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
