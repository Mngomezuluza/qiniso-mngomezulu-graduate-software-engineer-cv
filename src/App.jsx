import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Link, Navigate, NavLink, Route, Routes, useParams } from 'react-router-dom';
import {
  achievements,
  certifications,
  documents,
  education,
  experience,
  gallerySections,
  highlights,
  impactStats,
  motivationLetter,
  navItems,
  profile,
  projectIntro,
  projects,
  skills,
  softSkills,
  socialLinks,
  spokenLanguages,
  staticSite,
  transcriptSnapshot
} from './siteData.js';

// three.js is only needed for the home page hero, so it loads as its own chunk.
const HeroModel = lazy(() => import('./HeroModel.jsx'));

const initialForm = {
  fullName: '',
  email: '',
  company: '',
  role: '',
  message: ''
};

// A plain surface. Kept as one component so every card shares the same element and class handling.
function TiltCard({ as: Component = 'div', className = '', children, ...props }) {
  return (
    <Component className={className} {...props}>
      {children}
    </Component>
  );
}

const shaderSource = `
precision mediump float;
uniform vec2 uSize;
uniform float uTime;

float hash(float n) { return fract(sin(n * 91.7) * 43758.5453); }

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uSize) / uSize.y;
  float angle = -0.62;
  vec2 p = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * uv;
  p.y += 0.16 * sin(p.x * 1.5 + uTime * 0.3) + 0.07 * sin(p.x * 3.4 - uTime * 0.21);

  float bands = p.y * 8.0;
  float id = floor(bands);
  float f = fract(bands);
  float h = hash(id);

  // Each slat carries its own slow pulse of light, like a cutting head passing along it.
  float sweep = sin(p.x * (1.1 + h * 1.6) + uTime * (0.22 + h * 0.45) + h * 6.2831);
  float lit = pow(max(sweep, 0.0), 3.0);
  float bevel = smoothstep(0.0, 0.05, f) * (1.0 - smoothstep(0.35, 1.0, f));

  vec3 ink = vec3(0.027, 0.039, 0.118);
  vec3 cobalt = vec3(0.13, 0.27, 0.98);
  vec3 violet = vec3(0.47, 0.25, 0.98);
  vec3 amber = vec3(1.0, 0.68, 0.22);

  vec3 col = ink * (0.7 + 0.5 * f);
  col += mix(cobalt, violet, h) * lit * bevel * 1.25;
  col += amber * pow(max(sweep, 0.0), 14.0) * smoothstep(0.12, 0.0, f) * 1.2;
  col *= 1.0 - 0.35 * dot(uv, uv);

  gl_FragColor = vec4(col, 1.0);
}`;

// Animated light slats behind the hero. Falls back to the CSS gradient on the
// parent when WebGL is unavailable, and draws a single still frame under reduced motion.
function ShaderBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return undefined;

    const compile = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }'));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, shaderSource));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const uSize = gl.getUniformLocation(program, 'uSize');
    const uTime = gl.getUniformLocation(program, 'uTime');

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let visible = true;
    const started = performance.now();

    const draw = () => {
      frame = 0;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.round(canvas.clientWidth * scale);
      const height = Math.round(canvas.clientHeight * scale);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      gl.uniform2f(uSize, width, height);
      gl.uniform1f(uTime, still ? 8 : 8 + (performance.now() - started) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.ready = 'true';
      if (!still && visible && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    observer.observe(canvas);
    window.addEventListener('resize', wake);
    document.addEventListener('visibilitychange', wake);
    wake();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', wake);
      document.removeEventListener('visibilitychange', wake);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-shader" aria-hidden="true" />;
}

// A photo that opens full size in a dialog when chosen.
function Photo({ image, className = '' }) {
  const dialogRef = useRef(null);
  return (
    <figure className={`photo ${className}`.trim()}>
      <button type="button" className="photo-open" onClick={() => dialogRef.current?.showModal()} aria-label={`View larger: ${image.caption || image.alt}`}>
        <img src={image.src} alt={image.alt} loading="lazy" />
      </button>
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
      <dialog
        ref={dialogRef}
        className="lightbox"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <img src={image.src} alt={image.alt} loading="lazy" />
        <form method="dialog">
          {image.caption ? <p>{image.caption}</p> : <span />}
          <button type="submit" className="secondary-button">Close</button>
        </form>
      </dialog>
    </figure>
  );
}

function readStoredTheme() {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null;
  }
}

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be unavailable (private mode); the choice still applies for this visit.
    }
    setTheme(next);
  };

  // Follow the operating system setting until the visitor picks a theme themselves.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event) => {
      if (readStoredTheme()) return;
      const next = event.matches ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        {isDark ? (
          <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
          </g>
        ) : (
          <path fill="currentColor" d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
        )}
      </svg>
    </button>
  );
}

function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />;
}

const revealSelector = '.reveal-card, .timeline';

// Adds .is-visible to cards and timelines as they scroll into view, including ones
// rendered later (filtered project cards, expanded experience).
function useRevealOnScroll(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const showAll = () => root.querySelectorAll(revealSelector).forEach((el) => el.classList.add('is-visible'));
      showAll();
      const mutations = new MutationObserver(showAll);
      mutations.observe(root, { childList: true, subtree: true });
      return () => mutations.disconnect();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0 }
    );

    const watch = () =>
      root.querySelectorAll(revealSelector).forEach((el) => {
        if (!el.classList.contains('is-visible')) observer.observe(el);
      });
    watch();
    const mutations = new MutationObserver(watch);
    mutations.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [rootRef]);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers, or the Clipboard API being blocked: fall back to a hidden textarea.
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    field.remove();
    return copied;
  }
}

// Returns 'idle' | 'copied' | 'failed' and a copy function; the status resets after a moment.
function useCopyStatus(text) {
  const [status, setStatus] = useState('idle');
  const resetTimer = useRef(0);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const copy = async () => {
    setStatus((await copyText(text)) ? 'copied' : 'failed');
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setStatus('idle'), 2200);
  };

  return [status, copy];
}

function CopyEmailButton({ email }) {
  const [status, handleCopy] = useCopyStatus(email);
  const label = { idle: 'Copy', copied: 'Copied!', failed: 'Press Ctrl+C' }[status];
  return (
    <button
      type="button"
      className={`copy-button ${status === 'copied' ? 'is-copied' : ''}`}
      onClick={handleCopy}
      aria-label={`Copy email address ${email}`}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        {status === 'copied' ? (
          <path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="m5 12.5 4.5 4.5L19 7.5" />
        ) : (
          <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            <rect x="8" y="8" width="12" height="12" rx="2.5" />
            <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
          </g>
        )}
      </svg>
      <span>{label}</span>
      <span className="visually-hidden" role="status">
        {status === 'copied' ? 'Email address copied to clipboard' : ''}
      </span>
    </button>
  );
}

function CountUp({ value, duration = 1400 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return undefined;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - (1 - progress) ** 3;
          setDisplay(Math.round(eased * value));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref} aria-hidden="true">
      {display}
    </span>
  );
}

function ImpactStats() {
  return (
    <dl className="stat-grid" aria-label="At a glance">
      {impactStats.map((stat) => (
        <div key={stat.label}>
          <dd className="impact-value">
            <CountUp value={stat.value} />
            <span className="visually-hidden">{stat.value}</span>
          </dd>
          <dt className="impact-label">{stat.label}</dt>
        </div>
      ))}
    </dl>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="section-eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

function PageShell({ className = '', children }) {
  const shellRef = useRef(null);
  useRevealOnScroll(shellRef);

  return (
    <div className={`page-shell ${className}`.trim()} ref={shellRef}>
      <header className="site-header">
        <div className="shell header-inner">
          <NavLink className="brand-name" to="/">
            Qiniso Mngomezulu
          </NavLink>
          <nav className="main-nav" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => (isActive ? 'nav-chip active' : 'nav-chip')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <ThemeToggle />
        </div>
        <ScrollProgress />
      </header>
      <main className="page-main shell">{children}</main>
      <footer className="site-footer shell">
        <p>
          <strong>{profile.name}</strong>
          <br />
          {profile.location}
        </p>
        <nav aria-label="Profiles">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </nav>
      </footer>
    </div>
  );
}

const cvHref = `${import.meta.env.BASE_URL}assets/docs/Qiniso_Mngomezulu_CV_ATS.docx`;
const currentJob = experience[0];
const professionalProjects = projects.filter((project) => project.category === 'Professional');
const capstone = projects.find((project) => project.slug === 'vr-interactive-modelling-application');
const workPhoto = gallerySections[0].images[0];

function DashboardPage() {
  // The portrait takes the model's place when WebGL is not available.
  const [modelUnavailable, setModelUnavailable] = useState(false);
  const handleUnavailable = useCallback(() => setModelUnavailable(true), []);
  const portrait = <img src={profile.portrait} alt="Portrait of Qiniso Mngomezulu in a white shirt" />;

  return (
    <PageShell className="home-page">
      <section className="hero">
        <ShaderBackdrop />
        <div className="hero-text">
          <div className="hero-identity">
            {modelUnavailable ? null : <span className="hero-avatar">{portrait}</span>}
            <p className="hero-status">
              <span className="status-dot" aria-hidden="true" />
              {currentJob.role} at {currentJob.company}, since July 2026
            </p>
          </div>
          <h1 className="hero-title">
            Qiniso <span>Mngomezulu</span>
          </h1>
          <p className="hero-summary">
            Software engineering graduate. I build and secure production features in Next.js, TypeScript and
            PostgreSQL, and support KPI dashboards on TIBCO Spotfire.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href={cvHref} download>
              Download CV
            </a>
            <NavLink to="/projects" className="glass-button">
              See the projects
            </NavLink>
            <NavLink to="/contact" className="glass-button">
              Get in touch
            </NavLink>
          </div>
          <div className="hero-meta">
            <span>{profile.location}</span>
            <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
            <span className="email-pill">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <CopyEmailButton email={profile.email} />
            </span>
          </div>
        </div>
        {modelUnavailable ? (
          <div className="hero-portrait">{portrait}</div>
        ) : (
          <Suspense fallback={<div className="hero-model" />}>
            <HeroModel onUnavailable={handleUnavailable} />
          </Suspense>
        )}
      </section>

      <section className="bento" aria-label="Overview">
        <article className="tile tile-now reveal-card">
          <p className="tile-kicker">What I do now</p>
          <h2>
            {currentJob.role}, {currentJob.company}
          </h2>
          <ul className="detail-list">
            <li>Built the role-based access control layer for a multi-tenant business platform, and secured API routes that had no authentication.</li>
            <li>Built an automated bi-weekly reporting pipeline with an approval step and email delivery.</li>
            <li>Helped trace production outages across Spotfire, TDV and an Enterprise Service Bus to their root causes.</li>
          </ul>
          <Link to="/about" className="card-link">Full experience and skills</Link>
        </article>

        <Link to="/about" className="tile tile-photo reveal-card" aria-label="About Qiniso: experience, skills and photos">
          <img src={workPhoto.src} alt={workPhoto.alt} loading="lazy" />
          <span className="tile-caption">{workPhoto.caption}</span>
        </Link>

        <article className="tile tile-projects reveal-card">
          <p className="tile-kicker">Professional projects</p>
          <ul className="project-rows">
            {professionalProjects.map((project) => (
              <li key={project.slug}>
                <Link to={`/projects/${project.slug}`}>
                  <strong>{project.title.split(' – ')[0]}</strong>
                  <span>{project.tech.slice(0, 3).join(', ').replace(/ \(.*?\)/g, '')}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/projects" className="card-link">All {projects.length} case studies</Link>
        </article>

        <article className="tile tile-stats reveal-card">
          <ImpactStats />
          <p className="tile-note">{spokenLanguages.join(', ')}</p>
        </article>

        <article className="tile tile-video reveal-card">
          <video src={profile.video} poster={profile.videoPoster} controls playsInline preload="none" aria-label="Short video of Qiniso" />
        </article>

        <Link to={`/projects/${capstone.slug}`} className="tile tile-capstone reveal-card">
          <img src={capstone.image} alt="" loading="lazy" />
          <div>
            <p className="tile-kicker">Capstone, Project Expo 2025</p>
            <h2>{capstone.title}</h2>
            <p>Draw in VR on a Meta Quest 3, cut on a laser cutter. I worked on the cloud storage side with a team of eight.</p>
          </div>
        </Link>

        <article className="tile tile-docs reveal-card">
          <p className="tile-kicker">Credentials</p>
          <h2>{documents.length} documents to download</h2>
          <ul className="doc-rows">
            {documents.slice(0, 4).map((item) => (
              <li key={item.title}>
                <a href={item.href} download>
                  <span>{item.title}</span>
                  <span className="document-type">{item.type}</span>
                </a>
              </li>
            ))}
          </ul>
          <Link to="/credentials" className="card-link">All credentials and certificates</Link>
        </article>

        <article className="tile tile-contact reveal-card">
          <p className="tile-kicker">Hiring?</p>
          <h2>Open to graduate and junior roles</h2>
          <p>Software engineering, full-stack, backend and platform.</p>
          <div className="tile-actions">
            <Link to="/contact" className="primary-button">Contact Qiniso</Link>
            <Link to="/motivation" className="secondary-button">Read the motivation letter</Link>
          </div>
        </article>
      </section>
    </PageShell>
  );
}

function ExperienceItem({ job }) {
  const [expanded, setExpanded] = useState(false);
  const leadCount = job.leadCount || job.points.length;
  const hiddenCount = job.points.length - leadCount;
  const visiblePoints = expanded ? job.points : job.points.slice(0, leadCount);

  return (
    <div className="timeline-item">
      <p className="timeline-period">{job.period}</p>
      <h3>{job.role}</h3>
      <p className="timeline-institution">{job.company}</p>
      <ul className="detail-list" id={`points-${job.company.replace(/\W+/g, '-')}`}>
        {visiblePoints.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {hiddenCount > 0 ? (
        <button
          type="button"
          className="text-button"
          aria-expanded={expanded}
          aria-controls={`points-${job.company.replace(/\W+/g, '-')}`}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? 'Show less' : `Show ${hiddenCount} more responsibilities`}
        </button>
      ) : null}
    </div>
  );
}

function AboutPage() {
  return (
    <PageShell>
      <SectionHeading
        eyebrow="About"
        title="Professional summary and story"
        description={profile.summary}
      />

      <section className="about-intro">
        <figure className="about-video reveal-card">
          <video src={profile.video} poster={profile.videoPoster} controls playsInline preload="none" aria-label="Short video of Qiniso" />
          <figcaption>A short AI-assisted video edit.</figcaption>
        </figure>
        <TiltCard as="article" className="glass-card reveal-card">
          <h2>Professional highlights</h2>
          <ul className="detail-list">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="availability-pill">{profile.availability}</p>
        </TiltCard>
      </section>

      <TiltCard as="section" className="glass-card reveal-card">
        <h2>Experience</h2>
        <div className="timeline">
          {experience.map((job) => (
            <ExperienceItem key={`${job.company}-${job.period}`} job={job} />
          ))}
        </div>
      </TiltCard>

      <section className="content-grid">
        <TiltCard as="article" className="glass-card reveal-card">
          <h2>Technical Skills</h2>
          <div className="skill-groups">
            {skills.map((group) => (
              <div key={group.title} className="skill-group">
                <h3>{group.title}</h3>
                <div className="tag-wrap">
                  {group.items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TiltCard>
      </section>

      <section className="content-grid two-column">
        <TiltCard as="article" className="glass-card reveal-card">
          <h2>Soft Skills</h2>
          <div className="tag-wrap">
            {softSkills.map((item) => (
              <span key={item} className="tag tag-strong">
                {item}
              </span>
            ))}
          </div>
        </TiltCard>

        <TiltCard as="article" className="glass-card reveal-card">
          <h2>Personal Strengths</h2>
          <p>
            My background in team sport, leadership environments, and faith-based values has shaped
            the way I work with people. I try to lead with discipline, respect, humility, and
            responsibility while still staying coachable and focused on continuous improvement.
          </p>
        </TiltCard>
      </section>

      <section className="gallery-section-block">
        <h2 className="gallery-heading">Beyond the code</h2>
        {gallerySections.map((section) => (
          <article key={section.title} className="gallery-group reveal-card">
            <header>
              <h3>{section.title}</h3>
              <p>{section.description}</p>
            </header>
            <div className="gallery-grid">
              {section.images.map((image) => (
                <Photo key={image.src} image={image} />
              ))}
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}

const projectFilters = ['All', 'Professional', 'Academic'];

function ProjectsPage() {
  const [filter, setFilter] = useState('All');
  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  return (
    <PageShell>
      <SectionHeading
        eyebrow="Projects"
        title="Engineering case studies"
        description={projectIntro}
      />

      <div className="filter-bar" role="group" aria-label="Filter projects">
        {projectFilters.map((option) => {
          const count = option === 'All' ? projects.length : projects.filter((project) => project.category === option).length;
          return (
            <button
              key={option}
              type="button"
              className={option === filter ? 'filter-chip active' : 'filter-chip'}
              aria-pressed={option === filter}
              onClick={() => setFilter(option)}
            >
              {option}
              <span className="filter-count">{count}</span>
            </button>
          );
        })}
      </div>

      <section className="project-grid" aria-live="polite">
        {visibleProjects.map((project, index) => (
          <TiltCard
            key={project.slug}
            as={Link}
            to={`/projects/${project.slug}`}
            className="glass-card project-summary-card reveal-card"
            style={{ '--reveal-delay': `${(index % 2) * 90}ms` }}
          >
            <div className="project-card-top">
              <span className={`category-badge category-${project.category.toLowerCase()}`}>{project.category}</span>
              {project.organisation ? <span className="project-card-org">{project.organisation}</span> : null}
            </div>
            <h2>{project.title}</h2>
            <p className="project-card-summary">{project.summary}</p>
            <div className="tag-wrap">
              {project.tech.slice(0, 5).map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
              {project.tech.length > 5 ? <span className="tag tag-more">+{project.tech.length - 5}</span> : null}
            </div>
            <span className="card-link">View case study</span>
          </TiltCard>
        ))}
      </section>
    </PageShell>
  );
}

function ProjectDetailPage() {
  const { slug } = useParams();
  const index = projects.findIndex((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (index === -1) {
    return <Navigate to="/projects" replace />;
  }

  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <PageShell>
      <Link to="/projects" className="back-link">
        <span aria-hidden="true">←</span> All projects
      </Link>

      <section className="project-showcase-grid">
        <TiltCard as="article" className="glass-card project-detail-card reveal-card">
          {project.image ? (
            <div className="project-media">
              <img src={project.image} alt={project.imageAlt || `${project.title} related showcase visual`} />
            </div>
          ) : null}

          <div className="project-body">
            <p className="project-stack">
              <span className={`category-badge category-${project.category.toLowerCase()}`}>{project.category}</span>
            </p>
            <h1 className="project-detail-title">{project.title}</h1>
            {project.organisation ? <p className="project-organisation">{project.organisation}</p> : null}
            <p className="project-summary">{project.summary}</p>

            {project.purpose ? (
              <div className="project-section-block">
                <h3>Purpose</h3>
                <p>{project.purpose}</p>
              </div>
            ) : null}

            {project.features ? (
              <div className="project-section-block">
                <h3>Key Features</h3>
                <ul className="detail-list">
                  {project.features.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {project.buildSteps ? (
              <div className="project-section-block">
                <h3>How It Was Built</h3>
                <ol className="number-list">
                  {project.buildSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            ) : null}

            <div className="content-grid two-column compact-grid">
              <div className="project-section-block">
                <h3>My Contribution</h3>
                <ul className="detail-list">
                  {project.contribution.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="project-section-block">
                <h3>Skills Demonstrated</h3>
                <div className="tag-wrap">
                  {project.skills.map((item) => (
                    <span key={item} className="tag tag-strong">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="project-section-block">
              <h3>Tech Stack</h3>
              <div className="tag-wrap">
                {project.tech.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {project.github ? (
              <div className="project-actions">
                <a href={project.github} target="_blank" rel="noreferrer" className="primary-button">
                  View on GitHub
                </a>
              </div>
            ) : null}

            {project.gallery ? (
              <div className="project-gallery-row">
                {project.gallery.map((image) => (
                  <Photo key={image.src} image={image} />
                ))}
              </div>
            ) : null}
          </div>
        </TiltCard>
      </section>

      <nav className="project-pager" aria-label="More projects">
        <Link to={`/projects/${previous.slug}`} className="pager-link">
          <span>Previous</span>
          <strong>{previous.title}</strong>
        </Link>
        <Link to={`/projects/${next.slug}`} className="pager-link pager-next">
          <span>Next</span>
          <strong>{next.title}</strong>
        </Link>
      </nav>
    </PageShell>
  );
}

function CredentialsPage() {
  return (
    <PageShell>
      <SectionHeading
        eyebrow="Credentials"
        title="Documents, education, and proof points"
        description="A clean review space for downloadable files, study history, and supporting milestones."
      />

      <section className="content-grid credentials-layout">
        <TiltCard className="glass-card reveal-card">
          <h2>Downloads</h2>
          <div className="document-list">
            {documents.map((documentItem) => (
              <a key={documentItem.title} className="document-card" href={documentItem.href} download>
                <div>
                  <p className="document-type">{documentItem.type}</p>
                  <h3>{documentItem.title}</h3>
                  <p>{documentItem.description}</p>
                </div>
                <span className="document-action">Download</span>
              </a>
            ))}
          </div>
        </TiltCard>

        <div className="stacked-panels">
          <TiltCard as="article" className="glass-card reveal-card">
            <h2>Education</h2>
            <div className="timeline">
              {education.map((item) => (
                <div key={`${item.institution}-${item.period}`} className="timeline-item">
                  <p className="timeline-period">{item.period}</p>
                  <h3>{item.award}</h3>
                  <p className="timeline-institution">
                    {item.link ? (
                      <a href={item.link} target="_blank" rel="noreferrer">
                        {item.institution}
                      </a>
                    ) : (
                      item.institution
                    )}
                  </p>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </TiltCard>

          <TiltCard as="article" className="glass-card reveal-card">
            <h2>Certificates</h2>
            <ul className="cert-list">
              {certifications.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p className="cert-meta">
                    {item.issuer}, {item.date}
                  </p>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
          </TiltCard>

          <TiltCard as="article" className="glass-card reveal-card">
            <h2>Academic Snapshot</h2>
            <div className="tag-wrap">
              {transcriptSnapshot.map((item) => (
                <span key={item} className="tag tag-strong">
                  {item}
                </span>
              ))}
            </div>
            <ul className="detail-list compact">
              {achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </TiltCard>
        </div>
      </section>
    </PageShell>
  );
}

const letterSignOff = [
  profile.name,
  `${profile.phone} | ${profile.email}`,
  `LinkedIn: ${profile.linkedin.replace(/^https:\/\/(www\.)?/, '')}`,
  `Portfolio: ${profile.portfolio.replace(/^https:\/\//, '').replace(/\/$/, '')}`
];

const letterPlainText = [
  motivationLetter.greeting,
  ...motivationLetter.paragraphs,
  [motivationLetter.closing, ...letterSignOff].join('\n')
].join('\n\n');

function CopyLetterButton() {
  const [status, handleCopy] = useCopyStatus(letterPlainText);
  const label = {
    idle: 'Copy letter text',
    copied: 'Copied to clipboard',
    failed: 'Copy failed: select the text instead'
  }[status];

  return (
    <button type="button" className={`secondary-button ${status === 'copied' ? 'is-copied' : ''}`} onClick={handleCopy}>
      {label}
      <span className="visually-hidden" role="status">
        {status === 'copied' ? 'Letter copied to clipboard' : ''}
      </span>
    </button>
  );
}

function MotivationPage() {
  // The page title becomes the suggested file name when the letter is saved as a PDF.
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${profile.name} - Letter of Motivation`;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <PageShell className="letter-page">
      <SectionHeading
        eyebrow="Motivation"
        title="Letter of motivation"
        description="A general letter about who I am, the work I have done so far, and the kind of role I am looking for."
      />

      <div className="letter-toolbar">
        <button type="button" className="primary-button" onClick={() => window.print()}>
          Print or save as PDF
        </button>
        <CopyLetterButton />
        <Link to="/credentials" className="secondary-button">
          CV and credentials
        </Link>
      </div>

      <article className="glass-card letter-card reveal-card">
        <header className="letter-head">
          <div>
            <p className="letter-name">{profile.name}</p>
            <p className="letter-role">{profile.headline}</p>
          </div>
          <address>
            {profile.location}
            <br />
            <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
            <br />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </address>
        </header>

        <div className="letter-body">
          <p>{motivationLetter.greeting}</p>
          {motivationLetter.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="letter-closing">{motivationLetter.closing}</p>
          <p className="letter-signature">
            <strong>{profile.name}</strong>
            <br />
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              {letterSignOff[2]}
            </a>
            <br />
            <a href={profile.portfolio} target="_blank" rel="noreferrer">
              {letterSignOff[3]}
            </a>
          </p>
        </div>
      </article>
    </PageShell>
  );
}

function ContactPage() {
  const [formState, setFormState] = useState(initialForm);
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitState({ status: 'idle', message: '' });

    const trimmedValues = Object.fromEntries(
      Object.entries(formState).map(([key, value]) => [key, value.trim()])
    );

    if (!trimmedValues.fullName || !trimmedValues.email || !trimmedValues.company || !trimmedValues.message) {
      setSubmitState({
        status: 'error',
        message: 'Please complete your name, email, company, and message.'
      });
      return;
    }

    if (staticSite) {
      const subject = `CV enquiry from ${trimmedValues.fullName} (${trimmedValues.company})`;
      const body = [
        `Name: ${trimmedValues.fullName}`,
        `Email: ${trimmedValues.email}`,
        `Company: ${trimmedValues.company}`,
        trimmedValues.role ? `Role or team: ${trimmedValues.role}` : null,
        '',
        trimmedValues.message
      ]
        .filter((line) => line !== null)
        .join('\n');

      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setSubmitState({
        status: 'success',
        message: 'Your email app should now open with the message ready to send.'
      });
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trimmedValues)
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to send your message right now.');
      }

      setSubmitState({
        status: 'success',
        message: 'Thank you. Your details have been saved and your message was sent.'
      });
      setFormState(initialForm);
    } catch (error) {
      setSubmitState({
        status: 'error',
        message: error.message || 'Something went wrong. Please try again.'
      });
    }
  };

  return (
    <PageShell>
      <SectionHeading
        eyebrow="Contact"
        title="Connect for opportunities"
        description={
          staticSite
            ? 'Recruiters and hiring teams can submit details here, and the form will open an email ready to send.'
            : 'Recruiters and hiring teams can submit details here, and the information will be stored in the database for follow-up.'
        }
      />

      <section className="content-grid contact-layout">
        <TiltCard as="article" className="glass-card reveal-card">
          <h2>Direct Contact</h2>
          <div className="contact-cards">
            <div className="contact-card contact-card-split">
              <a href={`mailto:${profile.email}`} className="contact-card-link">
                <span>Email</span>
                <strong>{profile.email}</strong>
              </a>
              <CopyEmailButton email={profile.email} />
            </div>
            <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="contact-card">
              <span>Phone</span>
              <strong>{profile.phone}</strong>
            </a>
            <a href={profile.linkedin} className="contact-card" target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              <strong>View profile</strong>
            </a>
            <a href={profile.github} className="contact-card" target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <strong>Open repositories</strong>
            </a>
            <a href={profile.githubSecondary} className="contact-card" target="_blank" rel="noreferrer">
              <span>GitHub (QinisoMngo)</span>
              <strong>Open repositories</strong>
            </a>
          </div>
        </TiltCard>

        <TiltCard as="form" className="glass-card contact-form reveal-card" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <label>
              Full name
              <input name="fullName" type="text" value={formState.fullName} onChange={handleChange} placeholder="Your full name" />
            </label>
            <label>
              Email address
              <input name="email" type="email" value={formState.email} onChange={handleChange} placeholder="you@company.com" />
            </label>
            <label>
              Company name
              <input name="company" type="text" value={formState.company} onChange={handleChange} placeholder="Company or organisation" />
            </label>
            <label>
              Role or team
              <input name="role" type="text" value={formState.role} onChange={handleChange} placeholder="Recruiter, hiring manager, team lead" />
            </label>
            <label className="full-span">
              Message
              <textarea
                name="message"
                value={formState.message}
                onChange={handleChange}
                rows="5"
                placeholder="Tell me about the role, team, or opportunity."
              />
            </label>
          </div>

          {submitState.message ? (
            <p className={submitState.status === 'success' ? 'form-message success' : 'form-message error'}>
              {submitState.message}
            </p>
          ) : null}

          <button type="submit" className="primary-button">
            {staticSite ? 'Send message by email' : 'Save and send message'}
          </button>
        </TiltCard>
      </section>
    </PageShell>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/credentials" element={<CredentialsPage />} />
        <Route path="/motivation" element={<MotivationPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
