"use client";

import { ArrowUpRight } from "lucide-react";
import type { ProjectLink } from "@/i18n/types";
import { PROJECT_LINKS_CLICKABLE } from "@/lib/project-links";

type Props = {
  link: ProjectLink;
  productionLabel: string;
  variant?: "card" | "modal";
};

function isProductionLink(label: string, productionLabel: string) {
  return label === productionLabel;
}

const baseActionClass =
  "inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 font-mono text-xs transition-all duration-200";

export function ProjectActionButton({
  link,
  productionLabel,
  variant = "card",
}: Props) {
  const isProduction = isProductionLink(link.label, productionLabel);

  const cardClass = `${baseActionClass} border-[color-mix(in_srgb,var(--green)_45%,transparent)] bg-[var(--green-tint)] text-accent`;

  const modalClass = isProduction
    ? `${baseActionClass} border-transparent bg-[var(--blue-400)] px-4 py-2.5 font-medium text-[var(--blue-950)] hover:bg-[var(--blue-300)]`
    : `${baseActionClass} border-[color-mix(in_srgb,var(--blue-400)_45%,transparent)] bg-transparent px-4 py-2.5 text-accent hover:bg-[var(--green-tint)]`;

  const className = `${variant === "modal" ? modalClass : cardClass} ${
    PROJECT_LINKS_CLICKABLE ? "cursor-pointer hover:opacity-90" : "cursor-default opacity-90"
  }`;

  const content = (
    <>
      {link.label}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
    </>
  );

  if (PROJECT_LINKS_CLICKABLE) {
    return (
      <a
        href={link.href}
        target={link.external ? "_blank" : undefined}
        rel={link.external ? "noopener noreferrer" : undefined}
        download={link.href.endsWith(".apk") ? true : undefined}
        onClick={(e) => e.stopPropagation()}
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <span className={className} aria-disabled="true">
      {content}
    </span>
  );
}
