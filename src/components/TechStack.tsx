import React from 'react';
import { useI18n } from '../context/I18nContext';

export const TechStack: React.FC = () => {
  const { t } = useI18n();

  return (
    <section id="skills" className="skills-section section-pad border-b border-[var(--line)]">
      <div className="wrap">
        <div className="skills-heading">
          <div>
            <h2>{t.skills.sectionTitle}</h2>
          </div>
          <p className="text-[var(--sc-ink-soft)] text-lg max-w-sm">
            {t.skills.sectionSubtitle}
          </p>
        </div>

        <div className="skills-specimens">
          {t.skills.categories.map((cat) => (
            <div key={cat.title} className="skills-specimen">
              <h3>{cat.title}</h3>
              <p className="skills-specimen-note">{cat.subtitle}</p>

              <ul className="skills-type-mosaic">
                {cat.skills.map((skill) => (
                  <li key={skill}>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
