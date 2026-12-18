import { useEffect, useState } from 'react';
import { copy, projectCopy, type Language } from './copy';
import { contributions, github, linkedin, projects } from './projects';

const sectionIds = ['about', 'skills', 'projects', 'contributions', 'experience', 'contact'];
const skills = [
  ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  ['React Native', 'Expo'],
  ['C#', '.NET', 'Java', 'Node.js', 'REST APIs'],
  ['SQL', 'MongoDB'],
  ['Jest', 'Jira', 'Xray'],
  ['Git', 'GitHub', 'Vite'],
];

type Theme = 'dark' | 'light';
const name = 'Jose Angel Mate Carias';
const title = 'Junior Software Developer';
const contactEmail = 'angelmate827@gmail.com';
const portraits = import.meta.glob<string>('./images/profile.webp', {
  eager: true, import: 'default', query: '?url',
});
const portrait = portraits['./images/profile.webp'];
const skillIcons = ['◇', '▯', '{ }', '▱', '✓', '⌘'];
const projectGroups = [[0, 1, 4, 5], [2, 3]];
const labels = {
  es: { photo: 'Retrato de Jose Angel Mate Carias', email: 'Enviar correo', copy: 'Copiar correo', copied: 'Correo copiado', failed: 'Selecciona la dirección para copiarla.', ecosystem: 'ConnectaOficios · Proyecto colaborativo', other: 'Otros proyectos técnicos', lead: 'Líder de equipo y desarrollador de software', team: 'Lideré el grupo asignado dentro del proyecto académico colaborativo.', training: 'Formación complementaria y certificaciones', diploma: 'Diplomado de Creación de Aplicaciones Web con Stack MERN' },
  en: { photo: 'Portrait of Jose Angel Mate Carias', email: 'Send email', copy: 'Copy email', copied: 'Email copied', failed: 'Select the address to copy it.', ecosystem: 'ConnectaOficios · Collaborative project', other: 'Other technical projects', lead: 'Team Lead & Software Developer', team: 'I led my assigned team within the collaborative academic project.', training: 'Additional training and certifications', diploma: 'Diploma Program in Web Application Development with the MERN Stack' },
};
const resumes = import.meta.glob<string>('./public-cv/cv-*.pdf', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
});

function readPreference(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The current session still works when storage is unavailable.
  }
}

export function App() {
  const [language, setLanguage] = useState<Language>(() => readPreference('portfolio-language') === 'en' ? 'en' : 'es');
  const [theme, setTheme] = useState<Theme>(() => readPreference('portfolio-theme') === 'light' ? 'light' : 'dark');
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'copied' | 'failed'>();
  const t = copy[language];
  const label = labels[language];

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  }

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy[language].description);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', copy[language].description);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'es' ? 'es_SV' : 'en_US');
    savePreference('portfolio-language', language);
    savePreference('portfolio-theme', theme);
  }, [language, theme]);

  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#main" aria-label={name}>JA<span>.</span></a>
          <nav aria-label={t.navLabel}>
            {sectionIds.map((id, index) => <a key={id} href={'#' + id}>{t.nav[index]}</a>)}
          </nav>
          <div className="preferences" role="group" aria-label={t.prefs}>
            <button type="button" onClick={() => setLanguage(language === 'es' ? 'en' : 'es')} aria-label={t.language}>
              <span className={language === 'es' ? 'active-language' : ''}>ES</span>
              <span aria-hidden="true"> / </span>
              <span className={language === 'en' ? 'active-language' : ''}>EN</span>
            </button>
            <button type="button" className="theme-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={t.theme} aria-pressed={theme === 'light'} title={theme === 'dark' ? t.light : t.dark}>
              <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="shell" tabIndex={-1}>
        <section className="hero" aria-labelledby="name">
          <div className="hero-content">
            <p className="status"><span aria-hidden="true" />{t.available}</p>
            <h1 id="name">Jose Angel<br /><span>Mate Carias</span></h1>
            <p className="role">{title}</p>
            <p className="intro">{t.intro}</p>
            <p className="location"><span aria-hidden="true">⌖</span> {t.location} <span className="location-divider" aria-hidden="true">/</span> {t.workModes}</p>
            <div className="actions">
              <a className="button primary" href="#projects">{t.view} <span aria-hidden="true">↓</span></a>
              <a className="button contact-button" href="#contact">{t.nav[5]} <span aria-hidden="true">↗</span></a>
              <a className="button" href="#resume">{t.cv}</a>
            </div>
            <div className="hero-links">
              <a className="button" href={github}>GitHub <span aria-hidden="true">↗</span></a>
              <a className="button" href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
              <a className="text-link hero-evidence" href="#contributions">{t.contributions} <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="portrait-frame">
            {portrait && !portraitFailed
              ? <img src={portrait} alt={label.photo} width={900} height={900} fetchPriority="high" onError={() => setPortraitFailed(true)} />
              : <span className="portrait-fallback" aria-hidden="true">JA<span>.</span></span>}
          </div>
        </section>

        <div className="overview">
          <section id="about" className="panel" aria-labelledby="about-heading">
            <h2 id="about-heading">{t.about}</h2>
            <p>{t.aboutText}</p>
            <p>{t.aboutApproach}</p>
            <p>{label.team} <a className="text-link" href="#projects">ConnectaOficios</a></p>
            <p className="language-note">{t.languages}</p>
          </section>
          <section id="skills" className="panel" aria-labelledby="skills-heading">
            <h2 id="skills-heading">{t.skills}</h2>
            <dl className="skill-list">
              {skills.map((group, index) => (
                <div key={group[0]}>
                  <dt><span className="skill-icon" aria-hidden="true">{skillIcons[index]}</span>{t.skillGroups[index]}</dt>
                  <dd><ul className="tags">{group.map((skill) => <li key={skill}>{skill}</li>)}</ul></dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <section id="projects" className="section-block" aria-labelledby="projects-heading">
          <h2 id="projects-heading">{t.projects}</h2>
          <p className="section-intro">{t.projectIntro}</p>
          {projectGroups.map((group, groupIndex) => (
          <div className="project-group" key={group[0]}>
          <h3 className="group-title">{groupIndex === 0 ? label.ecosystem : label.other}</h3>
          <div className={groupIndex === 0 ? 'project-grid ecosystem' : 'project-grid secondary-projects'}>
            {group.map((index) => {
              const project = projects[index];
              const [description, problem, context, contribution, limitation] = projectCopy[language][index];
              return (
                <article className={index === 0 ? 'project-card project-primary' : 'project-card'} key={project.repo}>
                  <div className="project-header">
                    <span className="project-icon" aria-hidden="true">{project.glyph}</span>
                    <span className="project-type">{t.types[project.category]}</span>
                  </div>
                  <h4>{project.name}</h4>
                  {index === 0 && <p className="project-role"><strong>{label.lead}</strong> · {label.team}</p>}
                  <p className="context">{context}</p>
                  <p>{description}</p>
                  <dl className="project-details">
                    <div><dt>{t.problem}</dt><dd>{problem}</dd></div>
                    {contribution && <div><dt>{t.role}</dt><dd>{contribution}</dd></div>}
                  </dl>
                  <details className="project-limit"><summary>{t.limit}</summary><p>{limitation}</p></details>
                  <ul className="tags">
                    {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
                  </ul>
                  <a className="text-link" href={github + '/' + project.repo} aria-label={t.repo + ' · ' + project.name}>{t.repo} <span aria-hidden="true">↗</span></a>
                </article>
              );
            })}
          </div>
          </div>
          ))}
        </section>

        <section id="contributions" className="section-block" aria-labelledby="contributions-heading">
          <h2 id="contributions-heading">{t.contributions}</h2>
          <p className="section-intro">{t.contributionsIntro}</p>
          <div className="evidence-grid">
            {contributions.map((url, index) => (
              <article className="panel evidence verified-card" key={url}>
                <h3>{t.commits[index][0]}</h3>
                <p>{t.commits[index][1]}</p>
                <a className="text-link" href={url} aria-label={t.evidence + ' · ' + t.commits[index][0]}>{t.evidence} <span aria-hidden="true">↗</span></a>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section-block" aria-labelledby="experience-heading">
          <h2 id="experience-heading">{t.experience}</h2>
          <div className="timeline">
            {t.experienceItems.map(([status, heading, detail]) => (
              <article className="panel evidence" key={heading}>
                <p className="context">{status}</p>
                <h3>{heading}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="panel resume" aria-labelledby="training-heading">
          <h2 id="training-heading"><span className="skill-icon" aria-hidden="true">◇</span>{label.training}</h2>
          <h3>{label.diploma}</h3>
          <p>Escuela Superior Franciscana Especializada (ESFE/ÁGAPE)</p>
          <ul className="tags diploma-tags">
            {['MongoDB', 'Express.js', 'React', 'Node.js'].map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
        </section>

        <section id="resume" className="panel resume" aria-labelledby="resume-heading">
          <h2 id="resume-heading">{t.downloads}</h2>
          {Object.keys(resumes).length === 0 && <p>{t.cvPending}</p>}
            <div className="actions">
              {(['es', 'en'] as const).map((edition) => {
                const url = resumes['./public-cv/cv-' + edition + '.pdf'];
                return url ? <a className="button" key={edition} href={url} download>{t.download} · {edition.toUpperCase()}</a> : null;
              })}
            </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading">{t.contact}</h2>
          <p>{t.contactText}</p>
          <a className="contact-address" href={'mailto:' + contactEmail}>{contactEmail}</a>
          <div className="actions">
            <a className="button primary" href={'mailto:' + contactEmail}><span aria-hidden="true">✉</span> {label.email}</a>
            <button type="button" className="button" onClick={copyEmail}>{label.copy}</button>
            <a className="button" href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
            <a className="button" href={github}>GitHub <span aria-hidden="true">↗</span></a>
          </div>
          <p className="copy-status" role="status">{copyStatus ? label[copyStatus] : ''}</p>
        </section>
      </main>
      <footer className="site-footer"><div className="shell">{name}<span>{t.location}</span></div></footer>
    </>
  );
}
