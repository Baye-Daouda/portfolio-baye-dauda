"use client";

import { motion } from "framer-motion";
import type { ProjectCaseStudy as CaseStudy } from "@/i18n/types";

type Labels = {
  problem: string;
  contribution: string;
  outcome: string;
};

type Props = {
  caseStudy: CaseStudy;
  labels: Labels;
};

export function ProjectCaseStudyBlock({ caseStudy, labels }: Props) {
  const items = [
    { key: "problem", label: labels.problem, text: caseStudy.problem },
    { key: "contribution", label: labels.contribution, text: caseStudy.contribution },
    { key: "outcome", label: labels.outcome, text: caseStudy.outcome },
  ] as const;

  return (
    <div className="project-drawer__story">
      <ol className="project-drawer__steps">
        {items.map((item, i) => (
          <motion.li
            key={item.key}
            className="project-drawer__step"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.18 + i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="project-drawer__step-num" aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="project-drawer__step-label">{item.label}</p>
              <p className="project-drawer__step-text">{item.text}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
