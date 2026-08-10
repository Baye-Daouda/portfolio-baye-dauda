"use client";

import { useDictionary } from "@/context/DictionaryContext";

export function Education() {
  const { dict } = useDictionary();

  return (
    <section id="education" className="section-aix scroll-mt-28">
      <p className="section-aix__label">
        <span className="section-aix__bars" aria-hidden />
        {dict.navItems.find((n) => n.id === "education")?.label}
      </p>

      <ul className="edu-list">
        {dict.education.map((item) => (
          <li key={`${item.school}-${item.degree}`}>
            <div>
              <h3>{item.degree}</h3>
              <p>
                {item.schoolUrl ? (
                  <a href={item.schoolUrl} target="_blank" rel="noopener noreferrer">
                    {item.school}
                  </a>
                ) : (
                  item.school
                )}
              </p>
              {item.note ? <p className="edu-list__note">{item.note}</p> : null}
            </div>
            <p className="edu-list__period">{item.period}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
