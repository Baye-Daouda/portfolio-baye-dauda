"use client";

import { ArrowUpRight } from "lucide-react";
import { useDictionary } from "@/context/DictionaryContext";
import { DisplayName } from "@/components/ui/DisplayName";
import { SignatureMark } from "@/components/ui/SignatureMark";

export function Hero() {
  const { dict } = useDictionary();
  const { profile, ui } = dict;

  return (
    <section className="hero-aix" aria-label={ui.mainContent}>
      <SignatureMark />
      <div className="hero-aix__copy">
        <p className="hero-aix__eyebrow">{ui.heroGreeting}</p>
        <h1 className="hero-aix__name">
          <DisplayName variant="hero" />
        </h1>

        <p className="hero-aix__headline">
          {(() => {
            const [left, right] = profile.title.split("&").map((s) => s.trim());
            return (
              <>
                <span className="hero-aix__italic">{left || profile.title}</span>
                {right ? (
                  <span className="hero-aix__solid">
                    {dict.locale === "fr" ? " & " : " Meets "}
                    {right}
                  </span>
                ) : (
                  <span className="hero-aix__solid"> · {profile.subtitle}</span>
                )}
              </>
            );
          })()}
        </p>

        <p className="hero-aix__bio">{profile.sidebarBio}</p>
        <p className="hero-aix__meta">{profile.sidebarMeta}</p>

        <div className="hero-aix__cta-row">
          <a href="#projects" className="btn-pill">
            {ui.viewProjects}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          <a href={`mailto:${profile.email}`} className="btn-pill btn-pill--ghost">
            {ui.contactMe}
          </a>
        </div>
      </div>

      <div className="hero-aix__focus" aria-label={ui.expertiseDomains}>
        {profile.domains.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
    </section>
  );
}
