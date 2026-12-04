import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useParams,
} from "react-router-dom";

import {
  ArrowUpRight,
  ArrowDownRight,
  ArrowLeft,
  Github,
  Linkedin,
  Mail,
  Compass,
} from "lucide-react";

import Media from "./components/Media";
import DevkotaQuote from "./components/DevkotaQuote";

import {
  profile,
  projects,
  photos,
  type Project,
} from "./data";

const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

/* ========================================
   SCROLL MANAGEMENT
======================================== */

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() => {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({ behavior: "instant" });
      });

      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

/* ========================================
   HEADER
======================================== */

function Header() {
  return (
    <header className="site-header container">
      <Link to="/" className="brand" aria-label="Home">
        <span lang="ne" className="brand-nepali">
          पार्थ
        </span>

        <span className="brand-dot" />
      </Link>

      <nav aria-label="Main navigation">
        <Link to="/work">Work</Link>
        <Link to="/#about">About</Link>
        <Link to="/photos">Photos</Link>

        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-resume"
        >
          CV <ArrowUpRight size={13} />
        </a>
      </nav>
    </header>
  );
}

/* ========================================
   SOCIAL LINKS
======================================== */

function Socials() {
  return (
    <div className="socials">
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        <Github size={19} strokeWidth={1.6} />
      </a>

      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <Linkedin size={19} strokeWidth={1.6} />
      </a>

      <a
        href={`mailto:${profile.email}`}
        aria-label="Email"
      >
        <Mail size={19} strokeWidth={1.6} />
      </a>
    </div>
  );
}

/* ========================================
   SECTION HEADER
======================================== */

function SectionHeader({
  number,
  title,
  link,
  linkText,
}: {
  number: string;
  title: string;
  link?: string;
  linkText?: string;
}) {
  return (
    <div className="section-header">
      <div>
        <span className="section-number">
          {number}
        </span>

        <h2>{title}</h2>
      </div>

      {link && (
        <Link to={link} className="inline-link">
          {linkText || "View all"}
          <ArrowUpRight size={16} />
        </Link>
      )}
    </div>
  );
}

/* ========================================
   HERO
======================================== */

function Hero() {
  return (
    <section className="hero">
      <div className="hero-location mono">
        <span>
          <span lang="ne">नेपाल</span>
          <span className="separator">/</span>
          Nepal
        </span>
      </div>

      <h1 className="hero-name">
        <span>Parth Thapa</span>
        <em>Chhetri.</em>
      </h1>

      <div className="hero-bottom">
        <div className="hero-intro">
          <p>
            I'm from Nepal and currently a sophomore at
            Colby College in Maine. Most of my background
            is in software development, but lately I've
            been getting more interested in GIS, remote
            sensing, and environmental science.
          </p>

          <Socials />
        </div>

        <a href="#work" className="explore-link">
          <span>Selected work</span>
          <ArrowDownRight size={28} strokeWidth={1.2} />
        </a>
      </div>

      <figure className="hero-figure">
        <Media
          src="himalaya.jpg"
          alt="A landscape photograph of the Himalayas in Nepal"
          className="hero-image"
          eager
        />

        <figcaption className="image-caption mono">
          <span className="caption-location">
            <Compass size={15} strokeWidth={1.5} />
            The Himalayas, Nepal
          </span>

          <span>Fig. 01</span>
        </figcaption>
      </figure>
    </section>
  );
}

/* ========================================
   FEATURED PROJECT CARD
======================================== */

function ProjectCard({
  project,
}: {
  project: Project;
}) {
  return (
    <article className="project-card">
      <Link
        to={`/work/${project.slug}`}
        className="project-card-link"
      >
        <Media
          key={project.image}
          src={project.image}
          alt={`${project.title} project`}
          className="project-media"
        />

        <div className="project-meta mono">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <div className="project-title">
          <h3>{project.title}</h3>
          <ArrowUpRight size={22} strokeWidth={1.4} />
        </div>

        <p>{project.description}</p>
      </Link>
    </article>
  );
}

/* ========================================
   OTHER PROJECTS
======================================== */

function OtherProjects() {
  const other = projects.filter(
    (project) => !project.featured
  );

  if (other.length === 0) return null;

  return (
    <div style={{ marginTop: "55px" }}>
      <h3
        style={{
          fontFamily: "var(--serif)",
          fontSize: "clamp(32px, 4vw, 45px)",
          fontWeight: 400,
          letterSpacing: "-0.025em",
          lineHeight: 1.1,
          marginBottom: "22px",
        }}
      >
        Other projects.
      </h3>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "grid",
          gap: "13px",
        }}
      >
        {other.map((project) => (
          <li
            key={project.slug}
            style={{
              fontSize: "14px",
              lineHeight: 1.7,
              color: "var(--muted)",
            }}
          >
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "7px",
                }}
              >
                <span
                  style={{
                    textDecoration: "underline",
                    textUnderlineOffset: "4px",
                    textDecorationColor: "var(--border)",
                  }}
                >
                  {project.title}
                </span>

                <ArrowUpRight
                  size={12}
                  strokeWidth={1.5}
                />
              </a>
            ) : (
              <span>{project.title}</span>
            )}
          </li>
        ))}
      </ul>

      <a
        href={`${profile.github.replace(/\/$/, "")}?tab=repositories`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-link"
        style={{
          marginTop: "25px",
          gap: "8px",
        }}
      >
        <Github size={16} strokeWidth={1.6} />
        View all repositories
        <ArrowUpRight size={14} />
      </a>
    </div>
  );
}

/* ========================================
   SELECTED WORK
======================================== */

function SelectedWork() {
  const featured = projects.filter(
    (project) => project.featured
  );

  return (
    <section className="section" id="work">
      <SectionHeader
        number="01 / Work"
        title="Selected work."
        link="/work"
        linkText="All projects"
      />

      <div className="featured-grid">
        {featured.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
          />
        ))}
      </div>

      <OtherProjects />
    </section>
  );
}

/* ========================================
   ABOUT
======================================== */

function About() {
  return (
    <section className="section" id="about">
      <SectionHeader
        number="02 / About"
        title="A little about me."
      />

      <div className="about-grid">
        <figure className="about-portrait">
          <Media
            src="profile.png"
            alt="Parth Thapa Chhetri"
            className="portrait-image"
          />

          <figcaption className="mono image-caption">
            <span>Parth Thapa Chhetri</span>
          </figcaption>
        </figure>

        <div className="about-text">
          <p className="about-lead">
            I grew up in Nepal and moved to Maine for
            college in 2025.
          </p>

          <p>
            I've been programming for several years,
            but I'm also interested in the outdoors and
            environmental science. I'm still figuring
            out what I want to do after college, and
            I've enjoyed getting to explore different
            fields along the way.
          </p>

          <p>
            Outside of school, I spend a lot of my time
            hiking, playing spikeball, and looking for
            opportunities to travel.
          </p>

          <div className="currently">
            <span className="mono eyebrow">
              Currently
            </span>

            <ul>
              <li>
                Studying at Colby College
              </li>

              <li>
                Working as a mobile developer at Lokala
              </li>
              <li>
                Leading the Colby Spikeball Club
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================
   PHOTOGRAPHY
======================================== */

function Photography({
  full = false,
}: {
  full?: boolean;
}) {
  return (
    <section className={full ? "photo-page" : "section"}>
      {full ? (
        <div className="page-intro">
          <span className="mono eyebrow">
            Places
          </span>

          <h1>Photos.</h1>

          <p>
            A few photographs from home and places
            I've spent time in.
          </p>
        </div>
      ) : (
        <SectionHeader
          number="03 / Places"
          title="Where I spend time."
          link="/photos"
          linkText="More photos"
        />
      )}

      <div className="photo-grid">
        {photos.map((photo) => (
          <figure
            className="photo-item"
            key={photo.image}
          >
            <Media
              src={photo.image}
              alt={photo.location}
              className="gallery-image"
            />

            <figcaption>
              <span>{photo.location}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ========================================
   FOOTER
======================================== */

function Footer() {
  return (
    <footer className="footer container">
      <div className="footer-main">
        <div>
          <span className="mono eyebrow">
            Contact
          </span>

          <h2>Get in touch.</h2>

          <a
            className="footer-email"
            href={`mailto:${profile.email}`}
          >
            {profile.email}
            <ArrowUpRight size={19} />
          </a>
        </div>

        <Socials />
      </div>

      <div className="footer-bottom mono">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>

        <span>Nepal / Maine</span>
      </div>
    </footer>
  );
}

/* ========================================
   HOME PAGE
======================================== */

function HomePage() {
  return (
    <main className="container" id="main-content">
      <Hero />
      <SelectedWork />
      <About />
      <DevkotaQuote />
      <Photography />
    </main>
  );
}

/* ========================================
   WORK PAGE
======================================== */

function WorkPage() {
  const featured = projects.filter(
    (project) => project.featured
  );

  return (
    <main
      className="container inner-page"
      id="main-content"
    >
      <div className="page-intro">
        <span className="mono eyebrow">
          Project archive
        </span>

        <h1>Work.</h1>

        <p>
          Projects from my classes, work, and things
          I've built on my own.
        </p>
      </div>

      <div className="featured-grid">
        {featured.map((project) => (
          <ProjectCard
            project={project}
            key={project.slug}
          />
        ))}
      </div>

      <OtherProjects />
    </main>
  );
}

/* ========================================
   INDIVIDUAL PROJECT PAGE
======================================== */

function ProjectPage() {
  const { slug } = useParams();

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) return <NotFound />;

  return (
    <main
      className="container inner-page project-page"
      id="main-content"
    >
      <Link to="/work" className="back-link">
        <ArrowLeft size={16} />
        All projects
      </Link>

      <div className="page-intro">
        <span className="mono eyebrow">
          {project.category}
          {project.year && ` / ${project.year}`}
        </span>

        <h1>{project.title}</h1>

        {project.description && (
          <p>{project.description}</p>
        )}
      </div>

      <Media
        key={project.slug}
        src={project.image}
        alt={project.title}
        className="case-study-image"
        eager
        contain
      />

      <div className="case-study-content">
        <aside className="project-sidebar">
          {project.year && (
            <>
              <span className="mono eyebrow">
                Year
              </span>

              <p>{project.year}</p>
            </>
          )}

          {project.tools.length > 0 && (
            <>
              <span className="mono eyebrow">
                Tools
              </span>

              <ul>
                {project.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              GitHub <ArrowUpRight size={15} />
            </a>
          )}

          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              Website <ArrowUpRight size={15} />
            </a>
          )}
        </aside>

        <article className="project-story">
          {project.overview && (
            <>
              <h2>Overview</h2>

              <p>{project.overview}</p>
            </>
          )}

          {project.contributions.length > 0 && (
            <>
              <h2>What I worked on</h2>

              <ul>
                {project.contributions.map(
                  (contribution) => (
                    <li key={contribution}>
                      {contribution}
                    </li>
                  )
                )}
              </ul>
            </>
          )}
        </article>
      </div>
    </main>
  );
}

/* ========================================
   PHOTOS PAGE
======================================== */

function PhotosPage() {
  return (
    <main
      className="container inner-page"
      id="main-content"
    >
      <Photography full />
    </main>
  );
}

/* ========================================
   RESUME PAGE
======================================== */

function ResumePage() {
  return (
    <main
      className="container inner-page"
      id="main-content"
    >
      <div className="page-intro">
        <h1>Résumé.</h1>

        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-link"
        >
          View PDF <ArrowUpRight size={18} />
        </a>
      </div>
    </main>
  );
}

/* ========================================
   404 PAGE
======================================== */

function NotFound() {
  return (
    <main
      className="container inner-page"
      id="main-content"
    >
      <div className="page-intro">
        <span className="mono eyebrow">
          404
        </span>

        <h1>Page not found.</h1>

        <Link to="/" className="inline-link">
          <ArrowLeft size={17} />
          Back home
        </Link>
      </div>
    </main>
  );
}

/* ========================================
   APPLICATION
======================================== */

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header />

      <Routes>
        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/work"
          element={<WorkPage />}
        />

        <Route
          path="/work/:slug"
          element={<ProjectPage />}
        />

        <Route
          path="/photos"
          element={<PhotosPage />}
        />

        <Route
          path="/resume"
          element={<ResumePage />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}