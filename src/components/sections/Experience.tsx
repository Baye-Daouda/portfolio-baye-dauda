"use client";

import { useDictionary } from "@/context/DictionaryContext";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

export function Experience() {
  const { dict } = useDictionary();

  return (
    <section id="experience" className="section-aix scroll-mt-28">
      <p className="section-aix__label">
        <span className="section-aix__bars" aria-hidden />
        {dict.navItems.find((n) => n.id === "experience")?.label}
      </p>

      <ul className="exp-list">
        {dict.experience.map((job, i) => (
          <li key={job.id} className="exp-list__item">
            <div className="exp-list__head">
              <h3>
                <span className="exp-list__num">{ROMAN[i] ?? String(i + 1)}.</span>{" "}
                {job.title}
                <span className="exp-list__sep"> — </span>
                {job.companyUrl ? (
                  <a href={job.companyUrl} target="_blank" rel="noopener noreferrer">
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
              </h3>
              <p className="exp-list__period">{job.period}</p>
            </div>
            <ul className="exp-list__bullets">
              {job.description.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <ul className="exp-list__tags">
              {job.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
