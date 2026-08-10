"use client";

import { useDictionary } from "@/context/DictionaryContext";

type Props = {
  sectionId: string;
  className?: string;
};

export function SectionHeading({ sectionId, className = "mb-12" }: Props) {
  const { dict } = useDictionary();
  const navIndex = dict.navItems.findIndex((n) => n.id === sectionId);
  const label = dict.navItems.find((n) => n.id === sectionId)?.label ?? sectionId;
  const index = navIndex >= 0 ? String(navIndex + 1).padStart(2, "0") : "";

  return (
    <h2 className={`section-heading ${className}`}>
      {index && <span className="section-heading__index">{index}.</span>}
      <span>{label}</span>
    </h2>
  );
}
