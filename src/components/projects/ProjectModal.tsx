"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { useDictionary } from "@/context/DictionaryContext";
import type { Project } from "@/i18n/types";
import { ProjectCaseStudyBlock } from "@/components/projects/ProjectCaseStudy";
import { ProjectActionButton } from "@/components/projects/ProjectActionButton";
import { getProjectLinks } from "@/lib/project-links";

type Props = {
  project: Project | null;
  onClose: () => void;
};

const ease = [0.16, 1, 0.3, 1] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease },
  },
};

export function ProjectModal({ project, onClose }: Props) {
  const { dict } = useDictionary();
  const { ui } = dict;
  const displayLinks = project ? getProjectLinks(project, ui.linkProduction) : [];

  useEffect(() => {
    if (!project) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div className="project-drawer">
          <motion.button
            type="button"
            aria-label={ui.close}
            onClick={onClose}
            className="project-drawer__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          <motion.article
            key={project.slug}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-desc"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease }}
            className="project-drawer__panel"
          >
            <header className="project-drawer__header">
              <div className="project-drawer__header-row">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="project-drawer__chip">
                      <Sparkles className="h-3 w-3" aria-hidden />
                      {project.category}
                    </span>
                    <span className="project-drawer__year">{project.year}</span>
                    {project.inProduction && (
                      <span className="badge-live">{ui.inProductionBadge}</span>
                    )}
                  </div>
                  <h2 id="project-modal-title" className="project-drawer__title">
                    {project.title}
                  </h2>
                  <p className="project-drawer__role">{project.role}</p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={ui.close}
                  className="project-drawer__close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            <motion.div
              id="project-modal-desc"
              className="project-drawer__body"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              <motion.p variants={itemVariants} className="project-drawer__lead">
                {project.longDescription}
              </motion.p>

              {project.images && project.images.length > 0 && (
                <motion.div variants={itemVariants} className="project-drawer__gallery">
                  {project.images.map((src) => (
                    <img key={src} src={src} alt="" loading="lazy" />
                  ))}
                </motion.div>
              )}

              {project.caseStudy && (
                <motion.div variants={itemVariants}>
                  <ProjectCaseStudyBlock
                    caseStudy={project.caseStudy}
                    labels={{
                      problem: ui.caseStudyProblem,
                      contribution: ui.caseStudyContribution,
                      outcome: ui.caseStudyOutcome,
                    }}
                  />
                </motion.div>
              )}

              <motion.div variants={itemVariants} className="project-drawer__block">
                <p className="project-drawer__label">{ui.keyHighlights}</p>
                <ul className="project-drawer__highlights">
                  {project.highlights.map((item, i) => (
                    <li key={item}>
                      <span className="project-drawer__index">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.ul variants={itemVariants} className="project-drawer__tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </motion.ul>
            </motion.div>

            {displayLinks.length > 0 && (
              <footer className="project-drawer__footer">
                {displayLinks.map((link, i) => (
                  <motion.div
                    key={`${link.label}-${link.href}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.28 + i * 0.06, duration: 0.35, ease }}
                  >
                    <ProjectActionButton
                      link={link}
                      productionLabel={ui.linkProduction}
                      variant="modal"
                    />
                  </motion.div>
                ))}
              </footer>
            )}
          </motion.article>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
