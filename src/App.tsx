import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from 'react';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import type { IconType } from 'react-icons';
import {
  SiDocker,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiRabbitmq,
  SiReact,
  SiRedis,
  SiTypescript,
} from 'react-icons/si';
import { FaGithub, FaLinkedinIn, FaRobot } from 'react-icons/fa6';
import { BentoCard } from './components/BentoCard';
import {
  education,
  experience,
  featuredStack,
  impact,
  profile,
  projects,
  skillGroups,
  type ProjectVisual,
  type StackIcon,
} from './data/portfolio';

const stackIcons: Record<StackIcon, IconType> = {
  react: SiReact,
  next: SiNextdotjs,
  typescript: SiTypescript,
  node: SiNodedotjs,
  postgres: SiPostgresql,
  mongo: SiMongodb,
  redis: SiRedis,
  docker: SiDocker,
  rabbitmq: SiRabbitmq,
  openai: FaRobot,
};

type AboutModalProps = {
  open: boolean;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
};

function AboutModal({ open, onClose, returnFocusRef }: AboutModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [onClose, open, returnFocusRef]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) onClose();
      }}
    >
      <section
        className="about-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-modal-title"
      >
        <div className="modal-heading">
          <div>
            <span className="eyebrow">ABOUT / FULL PROFILE</span>
            <h2 id="about-modal-title">Building across the whole stack.</h2>
          </div>
          <button
            ref={closeButtonRef}
            className="icon-button modal-close"
            type="button"
            onClick={onClose}
            aria-label="Close about panel"
          >
            <X aria-hidden="true" />
          </button>
        </div>

        <div className="modal-grid">
          <div className="modal-story">
            <p className="modal-lede">{profile.summary}</p>
            <div className="education-block">
              <div className="education-icon" aria-hidden="true">
                <GraduationCap />
              </div>
              <div>
                <span className="eyebrow">EDUCATION</span>
                <h3>{education.degree}</h3>
                <p>{education.school}</p>
                <small>
                  {education.period} · {education.score}
                </small>
              </div>
            </div>
          </div>

          <div className="skill-groups" aria-label="Technical skills">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.label}>
                <span>{group.label}</span>
                <p>{group.items.join(' · ')}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <div className="modal-location">
            <MapPin aria-hidden="true" />
            {profile.location}
          </div>
          <a className="button button-primary" href={`mailto:${profile.email}`}>
            Start a conversation
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}

function ProjectArtwork({
  visual,
  metric,
  metricLabel,
}: {
  visual: ProjectVisual;
  metric: string;
  metricLabel: string;
}) {
  return (
    <div className={`project-artwork artwork-${visual}`} aria-hidden="true">
      <div className="artwork-orbit orbit-one" />
      <div className="artwork-orbit orbit-two" />
      <div className="artwork-panel artwork-panel-main">
        <div className="artwork-panel-top">
          <span />
          <span />
          <span />
        </div>
        <div className="artwork-chart">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="artwork-panel artwork-panel-float">
        <strong>{metric}</strong>
        <span>{metricLabel}</span>
      </div>
      <div className="artwork-node node-one" />
      <div className="artwork-node node-two" />
      <div className="artwork-node node-three" />
    </div>
  );
}

function App() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [projectIndex, setProjectIndex] = useState(0);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const aboutButtonRef = useRef<HTMLButtonElement>(null);
  const copyTimerRef = useRef<number | undefined>(undefined);
  const activeProject = projects[projectIndex];

  const closeAbout = useCallback(() => setAboutOpen(false), []);

  useEffect(
    () => () => {
      window.clearTimeout(copyTimerRef.current);
    },
    [],
  );

  const copyEmail = async () => {
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        copied = true;
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = profile.email;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        copied = document.execCommand('copy');
        textArea.remove();
      }
    } catch {
      copied = false;
    }

    setCopyState(copied ? 'copied' : 'failed');
    window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopyState('idle'), 2400);
  };

  const moveProject = (direction: -1 | 1) => {
    setProjectIndex((current) =>
      (current + direction + projects.length) % projects.length,
    );
  };

  const trackPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      '--pointer-x',
      `${event.clientX - bounds.left}px`,
    );
    event.currentTarget.style.setProperty(
      '--pointer-y',
      `${event.clientY - bounds.top}px`,
    );
  };

  const socialLinks = [
    {
      label: 'GitHub',
      href: profile.github,
      icon: FaGithub,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: profile.linkedin,
      icon: FaLinkedinIn,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${profile.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'Résumé',
      href: profile.resume,
      icon: FileText,
      external: true,
    },
  ];

  return (
    <main className="portfolio-shell">
      <a className="skip-link" href="#projects">
        Skip to projects
      </a>

      <div className="bento-frame">
        <div className="frame-mark frame-mark-top" aria-hidden="true">
          SG / 26
        </div>
        <div className="frame-mark frame-mark-bottom" aria-hidden="true">
          SURAT, IN
        </div>

        <div className="bento-grid" onPointerMove={trackPointer}>
          <BentoCard className="hero-card" delay={30}>
            <div className="hero-signal" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="hero-copy">
              <span className="eyebrow">HELLO / FULL-STACK DEVELOPER</span>
              <h1>
                Hi, I’m Smit<span className="accent-mark">.</span>
              </h1>
              <p>{profile.shortIntro}</p>
            </div>
            <div className="hero-meta">
              <span>
                <MapPin aria-hidden="true" /> {profile.location}
              </span>
              <span>
                <Code2 aria-hidden="true" /> {profile.experience} in production
              </span>
            </div>
          </BentoCard>

          <BentoCard className="avatar-card" delay={90} aria-label="Abstract profile artwork">
            <img
              src="/developer-avatar.webp"
              alt="Abstract faceted glass bust used as a decorative representation of Smit"
            />
            <div className="avatar-vignette" aria-hidden="true" />
            <div className="avatar-caption">
              <span className="status-dot" aria-hidden="true" />
              ABSTRACT PROFILE / GENERATED ART
            </div>
          </BentoCard>

          <BentoCard className="social-card" delay={150} aria-label="Professional links">
            {socialLinks.map(({ label, href, icon: Icon, external }) => (
              <a
                className="social-link"
                href={href}
                key={label}
                aria-label={label}
                data-tooltip={label}
                {...(external
                  ? { target: '_blank', rel: 'noreferrer' }
                  : {})}
              >
                <Icon aria-hidden="true" />
                <span className="sr-only">{label}</span>
              </a>
            ))}
          </BentoCard>

          <BentoCard className="contact-card" delay={210}>
            <div>
              <span className="eyebrow">START A CONVERSATION</span>
              <h2>Have a product worth building?</h2>
              <p>Let’s turn the moving parts into something clear, fast, and dependable.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}>
                Email me
                <ArrowUpRight aria-hidden="true" />
              </a>
              <button
                className={`button button-icon ${copyState === 'copied' ? 'is-success' : ''}`}
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copyState === 'copied' ? (
                  <Check aria-hidden="true" />
                ) : (
                  <Copy aria-hidden="true" />
                )}
              </button>
            </div>
          </BentoCard>

          <BentoCard className="about-card" delay={270}>
            <div className="card-heading-row">
              <span className="eyebrow">ABOUT / HOW I WORK</span>
              <span className="card-index">01</span>
            </div>
            <p className="about-statement">
              From interface detail to distributed workflows, I like making complex systems
              feel <em>understandable.</em>
            </p>
            <div className="about-footer">
              <div className="mini-proof">
                <span>FOCUS</span>
                <strong>Scalable · maintainable · useful</strong>
              </div>
              <button
                ref={aboutButtonRef}
                className="round-link"
                type="button"
                onClick={() => setAboutOpen(true)}
                aria-label="Read more about Smit"
              >
                <ArrowUpRight aria-hidden="true" />
              </button>
            </div>
          </BentoCard>

          <BentoCard className="experience-card" delay={330}>
            <div className="card-heading-row">
              <span className="eyebrow">EXPERIENCE / 2025 — NOW</span>
              <BriefcaseBusiness aria-hidden="true" />
            </div>
            <div className="timeline">
              {experience.map((item) => (
                <article className="timeline-item" key={`${item.company}-${item.role}`}>
                  <div className="timeline-rail" aria-hidden="true">
                    <span className={item.current ? 'is-current' : ''} />
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-title">
                      <h3>{item.role}</h3>
                      <time>{item.period}</time>
                    </div>
                    <p className="company">{item.company}</p>
                    <p>{item.highlight}</p>
                  </div>
                </article>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="projects-card" delay={390} id="projects">
            <div className="project-topline">
              <div>
                <span className="eyebrow">SELECTED WORK / 04</span>
                <span className="project-counter">
                  0{projectIndex + 1} <i>/</i> 04
                </span>
              </div>
              <div className="project-controls" aria-label="Project carousel controls">
                <button
                  className="icon-button"
                  type="button"
                  onClick={() => moveProject(-1)}
                  aria-label="Previous project"
                >
                  <ChevronLeft aria-hidden="true" />
                </button>
                <button
                  className="icon-button"
                  type="button"
                  onClick={() => moveProject(1)}
                  aria-label="Next project"
                >
                  <ChevronRight aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="project-stage" key={activeProject.name} aria-live="polite">
              <div className="project-copy">
                <p className="project-kicker">{activeProject.category}</p>
                <h2>{activeProject.name}</h2>
                <p className="project-description">{activeProject.description}</p>
                <div className="project-tech" aria-label="Technologies used">
                  {activeProject.tech.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
              <ProjectArtwork
                visual={activeProject.visual}
                metric={activeProject.metric}
                metricLabel={activeProject.metricLabel}
              />
            </div>

            <div className="project-footer">
              <div className="project-tabs" aria-label="Choose a project">
                {projects.map((project, index) => (
                  <button
                    className={index === projectIndex ? 'is-active' : ''}
                    type="button"
                    key={project.name}
                    onClick={() => setProjectIndex(index)}
                    aria-label={`Show ${project.name}`}
                    aria-pressed={index === projectIndex}
                  >
                    <span>{project.shortName}</span>
                  </button>
                ))}
              </div>
              <a
                className="text-link"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                Browse code <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </BentoCard>

          <BentoCard className="stack-card" delay={450}>
            <div className="card-heading-row">
              <span className="eyebrow">STACK / DAILY TOOLS</span>
              <span className="card-index">02</span>
            </div>
            <div className="stack-glow" aria-hidden="true" />
            <div className="stack-marquee">
              <div className="stack-track">
                {[...featuredStack, ...featuredStack].map((item, index) => {
                  const Icon = stackIcons[item.icon];
                  const duplicate = index >= featuredStack.length;
                  return (
                    <div
                      className="tech-chip"
                      key={`${item.name}-${index}`}
                      aria-hidden={duplicate || undefined}
                    >
                      <span>
                        <Icon aria-hidden="true" />
                      </span>
                      {item.name}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="stack-marquee reverse" aria-hidden="true">
              <div className="stack-track">
                {[...featuredStack].reverse().concat([...featuredStack].reverse()).map(
                  (item, index) => {
                    const Icon = stackIcons[item.icon];
                    return (
                      <div className="tech-chip" key={`${item.name}-reverse-${index}`}>
                        <span>
                          <Icon aria-hidden="true" />
                        </span>
                        {item.name}
                      </div>
                    );
                  },
                )}
              </div>
            </div>
            <p className="stack-note">Interfaces, services, data, queues, and delivery.</p>
          </BentoCard>

          <BentoCard className="lens-card" delay={510}>
            <div className="lens-icon" aria-hidden="true">
              <Sparkles />
            </div>
            <div className="lens-copy">
              <span className="eyebrow">CURRENT LENS</span>
              <p>Always exploring better ways to build scalable software.</p>
            </div>
            <div className="lens-proof" aria-label="Selected impact metrics">
              {impact.slice(0, 2).map((item) => (
                <span key={item.label}>
                  <strong>{item.value}</strong>
                  {item.label}
                </span>
              ))}
            </div>
          </BentoCard>
        </div>
      </div>

      <AboutModal
        open={aboutOpen}
        onClose={closeAbout}
        returnFocusRef={aboutButtonRef}
      />

      <div className={`toast ${copyState !== 'idle' ? 'is-visible' : ''}`} role="status">
        {copyState === 'copied' ? (
          <>
            <Check aria-hidden="true" /> Email copied
          </>
        ) : copyState === 'failed' ? (
          <>Copy failed — {profile.email}</>
        ) : null}
      </div>
    </main>
  );
}

export default App;
