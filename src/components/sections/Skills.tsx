"use client";

import { useDictionary } from "@/context/DictionaryContext";

export function Skills() {
  const { dict } = useDictionary();

  return (
    <section id="skills" className="section-aix scroll-mt-28">
      <p className="section-aix__label">
        <span className="section-aix__bars" aria-hidden />
        {dict.navItems.find((n) => n.id === "skills")?.label}
      </p>

      <ul className="skills-grid">
        {dict.skillGroups.map((group) => (
          <li key={group.title} className="skills-grid__item">
            <h3>{group.title}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
