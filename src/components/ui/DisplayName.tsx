"use client";

import { useDictionary } from "@/context/DictionaryContext";

type Variant = "hero" | "sidebar";

type Props = {
  variant?: Variant;
  className?: string;
};

export function DisplayName({ variant = "hero", className = "" }: Props) {
  const { dict } = useDictionary();
  const { line1, line2 } = dict.profile.name;

  if (variant === "sidebar") {
    return (
      <span className={`name-animate inline-block ${className}`}>
        <span className="block leading-[1.1] text-heading">{line1}</span>
        <span className="mt-1 block leading-none tracking-[0.04em] text-accent">{line2}</span>
      </span>
    );
  }

  return (
    <span className={`name-animate inline ${className}`}>
      <span className="whitespace-nowrap">{line1}</span>{" "}
      <span className="whitespace-nowrap text-accent">{line2}</span>
    </span>
  );
}
