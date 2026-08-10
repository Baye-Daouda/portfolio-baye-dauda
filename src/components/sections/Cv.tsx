"use client";

import { ArrowUpRight } from "lucide-react";
import { useDictionary } from "@/context/DictionaryContext";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Cv() {
  const { dict } = useDictionary();
  const { profile, ui } = dict;

  return (
    <section id="cv" className="section-aix scroll-mt-28">
      <p className="section-aix__label">
        <span className="section-aix__bars" aria-hidden />
        {dict.navItems.find((n) => n.id === "cv")?.label}
      </p>
      <SectionHeading sectionId="cv" className="!hidden" />
      <p className="projects-lead max-w-xl">{profile.cvIntro}</p>

      <div className="mt-8 flex flex-wrap gap-4">
        <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" download className="btn-pill">
          {ui.downloadCv}
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
        <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="btn-pill btn-pill--ghost">
          {ui.openInNewTab}
        </a>
      </div>
    </section>
  );
}
