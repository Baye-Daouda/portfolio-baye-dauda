"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useDictionary } from "@/context/DictionaryContext";
import type { Project } from "@/i18n/types";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { getProjectLinks } from "@/lib/project-links";
import { getCategoryIcon } from "@/lib/project-visuals";
import { TiltCard } from "@/components/fx/TiltCard";

const OTHER_PREVIEW_COUNT = 3;

export function Projects() {
  const { dict } = useDictionary();
  const [selected, setSelected] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);

  const featured = dict.projects.filter((p) => p.featured);
  const other = dict.projects.filter((p) => !p.featured);
  const visibleOther = showAll ? other : other.slice(0, OTHER_PREVIEW_COUNT);

  return (
    <>
      <section id="projects" className="section-aix scroll-mt-28">
        <p className="section-aix__label">
          <span className="section-aix__bars" aria-hidden />
          {dict.navItems.find((n) => n.id === "projects")?.label}
        </p>

        <h2 className="projects-title">
          <em>{dict.ui.featuredEm}</em>{" "}
          <span className="projects-title__outline">{dict.ui.featuredOutline}</span>{" "}
          <span className="projects-title__soft">{dict.ui.featuredSoft}</span>
        </h2>
        <p className="projects-lead">{dict.profile.sidebarBio}</p>

        <ul className="project-showcase">
          {featured.map((project, i) => {
            const CategoryIcon = getCategoryIcon(project.category);
            return (
              <li key={project.slug}>
                <TiltCard>
                  <button
                    type="button"
                    className="project-showcase__card"
                    onClick={() => setSelected(project)}
                  >
                    <div
                      className="project-showcase__cover"
                      style={
                        project.images?.[0]
                          ? {
                              backgroundImage: `linear-gradient(180deg, color-mix(in srgb, var(--navy) 15%, transparent), color-mix(in srgb, var(--navy) 88%, transparent)), url(${project.images[0]})`,
                              backgroundSize: "cover",
                              backgroundPosition: "top",
                            }
                          : undefined
                      }
                    >
                      <div className="project-showcase__cover-meta">
                        <span>
                          {String(i + 1).padStart(2, "0")} / {project.year}
                        </span>
                        {project.inProduction && (
                          <span className="badge-live">{dict.ui.inProductionBadge}</span>
                        )}
                      </div>
                      <span className="project-showcase__cover-icon">
                        <CategoryIcon aria-hidden strokeWidth={1.75} />
                      </span>
                    </div>
                    <div className="project-showcase__content">
                      <h3>{project.title}</h3>
                      <p className="project-showcase__cat">{project.category}</p>
                      <p className="project-showcase__desc">{project.description}</p>
                      <div className="project-showcase__foot">
                        <ul>
                          {project.tags.slice(0, 4).map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                        <span className="project-showcase__open">
                          {dict.ui.keyHighlights}
                          <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </span>
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </li>
            );
          })}
        </ul>

        {other.length > 0 && (
          <div className="mt-16">
            <p className="section-aix__label">{dict.ui.otherProjects}</p>
            <ul className="other-list">
              {visibleOther.map((project, i) => {
                const links = getProjectLinks(project, dict.ui.linkProduction);
                return (
                  <li key={project.slug}>
                    <button
                      type="button"
                      className="other-list__row"
                      onClick={() => setSelected(project)}
                    >
                      <span className="other-list__num">
                        {String(featured.length + i + 1).padStart(2, "0")}
                      </span>
                      <span className="other-list__title">{project.title}</span>
                      <span className="other-list__year">{project.year}</span>
                      <ArrowUpRight className="h-4 w-4 opacity-50" aria-hidden />
                    </button>
                    {links[0] && (
                      <span className="sr-only">{links[0].label}</span>
                    )}
                  </li>
                );
              })}
            </ul>
            {other.length > OTHER_PREVIEW_COUNT && (
              <button
                type="button"
                className="btn-pill mt-8"
                onClick={() => setShowAll((v) => !v)}
              >
                {showAll ? dict.ui.showLessProjects : dict.ui.showMoreProjects}
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </button>
            )}
          </div>
        )}
      </section>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
