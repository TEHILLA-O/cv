import {
  profile,
  projects,
  caseStudy,
  roleTargets,
  experience,
  skills,
  education,
} from "@/data/profile";
import Link from "next/link";
import { SectionFadeIn } from "@/components/SectionFadeIn";
import { BackToTop } from "@/components/BackToTop";
import { Nav } from "@/components/Nav";

export default function Home() {
  return (
    <>
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-white focus:outline-none"
      >
        Skip to content
      </a>
      <Nav cvUrl={profile.cvUrl} />

      <main className="pt-24 sm:pt-28 pb-24">
        <SectionFadeIn
          id="hero"
          className="relative border-b border-[var(--color-border)] bg-gradient-to-b from-[var(--color-bg)] via-[var(--color-surface)] to-[var(--color-bg)] px-6 py-20 sm:py-28"
        >
          <div className="hero-card-gradient mx-auto max-w-3xl text-center rounded-3xl border border-[var(--color-border)] px-6 py-10 shadow-xl backdrop-blur-md transition-transform duration-500 hover:-translate-y-1">
            <h1 className="font-display text-4xl font-normal tracking-tight text-[var(--color-text)] sm:text-5xl md:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-xl text-[var(--color-accent)] font-semibold tracking-wide uppercase">
              {profile.title}
            </p>
            <p className="mt-3 max-w-2xl mx-auto text-[var(--color-text-muted)] text-lg">
              {profile.tagline}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-[var(--color-text-muted)]">
              <span>{profile.location}</span>
              <a href={`mailto:${profile.email}`} className="text-[var(--color-accent)] hover:underline">
                {profile.email}
              </a>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              {profile.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-[var(--color-accent)]/30 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-accent-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                Download CV
              </Link>
            </div>
          </div>
        </SectionFadeIn>

        <SectionFadeIn id="projects" className="px-6 py-16 sm:py-20" delay={0.08}>
          <div className="mx-auto max-w-3xl">
            <span className="section-label">01</span>
            <h2 className="font-display text-3xl font-normal text-[var(--color-text)] section-heading">
              Projects
            </h2>
            <p className="mt-2 text-[var(--color-text-muted)]">
              ML pipelines, APIs, and AI systems with measurable outcomes.
            </p>
            <ul className="mt-10 space-y-12">
              {projects.map((project) => (
                <li
                  key={project.title}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[var(--color-accent)] hover:shadow-[var(--color-accent)]/10"
                >
                  <h3 className="font-display text-xl font-normal text-[var(--color-text)]">
                    {project.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1 text-xs font-medium text-[var(--color-text-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-[var(--color-text-muted)]">
                    {project.outcomes.map((outcome, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-[var(--color-accent)]">·</span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                  {"url" in project && (project.url || project.repo) && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      {project.url && (
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-[var(--color-accent)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]">
                          View project →
                        </a>
                      )}
                      {project.repo && (
                        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-[var(--color-accent)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]">
                          Code →
                        </a>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </SectionFadeIn>

        <SectionFadeIn
          id="case-study"
          className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-16 sm:py-20"
          delay={0.1}
        >
          <div className="mx-auto max-w-3xl">
            <span className="section-label">Case study</span>
            <h2 className="font-display text-3xl font-normal text-[var(--color-text)] section-heading">
              {caseStudy.title}
            </h2>
            <p className="mt-2 text-[var(--color-text-muted)]">{caseStudy.subtitle}</p>
            <div className="mt-10 space-y-10">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                  Problem
                </h3>
                <p className="mt-2 text-[var(--color-text-muted)]">{caseStudy.problem}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                  Approach
                </h3>
                <ul className="mt-2 space-y-2 text-sm text-[var(--color-text-muted)]">
                  {caseStudy.approach.map((step, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-[var(--color-accent)]">·</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                  Results
                </h3>
                <ul className="mt-2 space-y-2 text-sm text-[var(--color-text-muted)]">
                  {caseStudy.results.map((result, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-[var(--color-accent)]">·</span>
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                  What I&apos;d do next
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">{caseStudy.nextSteps}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {caseStudy.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1 text-xs font-medium text-[var(--color-text-muted)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </SectionFadeIn>

        <SectionFadeIn
          id="experience"
          className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-16 sm:py-20"
          delay={0.12}
        >
          <div className="mx-auto max-w-3xl">
            <span className="section-label">02</span>
            <h2 className="font-display text-3xl font-normal text-[var(--color-text)] section-heading">
              Experience
            </h2>
            <p className="mt-2 text-[var(--color-text-muted)]">
              Data, automation, and stakeholder delivery in logistics and business analysis.
            </p>
            <ul className="mt-10 space-y-6">
              {experience.map((job) => (
                <li
                  key={`${job.company}-${job.role}`}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[var(--color-accent)] hover:shadow-[var(--color-accent)]/10"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-[var(--color-text)]">
                      {job.role} — {job.company}
                    </h3>
                    <span className="text-sm text-[var(--color-text-muted)]">{job.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">{job.location}</p>
                  <ul className="mt-3 space-y-1.5 text-sm text-[var(--color-text-muted)]">
                    {job.highlights.map((h, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-[var(--color-accent)]">·</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </SectionFadeIn>

        <SectionFadeIn id="skills" className="px-6 py-16 sm:py-20" delay={0.16}>
          <div className="mx-auto max-w-3xl">
            <span className="section-label">03</span>
            <h2 className="font-display text-3xl font-normal text-[var(--color-text)] section-heading">
              Skills
            </h2>
            <p className="mt-2 text-[var(--color-text-muted)]">
              Programming, ML, data engineering, and infrastructure.
            </p>
            <p className="mt-3 text-sm font-medium text-[var(--color-accent)]">
              Most relevant for: {roleTargets.join(", ")}.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {skills.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[var(--color-accent)] hover:shadow-[var(--color-accent)]/10"
                >
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                    {group.category}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SectionFadeIn>

        <SectionFadeIn
          id="education"
          className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-16 sm:py-20"
          delay={0.2}
        >
          <div className="mx-auto max-w-3xl">
            <span className="section-label">04</span>
            <h2 className="font-display text-3xl font-normal text-[var(--color-text)] section-heading">
              Education
            </h2>
            <ul className="mt-10 space-y-6">
              {education.map((edu) => (
                <li
                  key={edu.degree}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[var(--color-accent)] hover:shadow-[var(--color-accent)]/10"
                >
                  <h3 className="font-semibold text-[var(--color-text)]">{edu.degree}</h3>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    {edu.school} — {edu.location}
                  </p>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {edu.period}
                    {edu.note && ` · ${edu.note}`}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </SectionFadeIn>

        <SectionFadeIn id="contact" className="px-6 py-16 sm:py-20" delay={0.24}>
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-label">05</span>
            <h2 className="font-display text-3xl font-normal text-[var(--color-text)] section-heading">
              Get in touch
            </h2>
            <p className="mt-3 text-[var(--color-text-muted)]">
              Open to roles in ML, data engineering, FinTech, and AI infrastructure.
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full bg-[var(--color-accent)] px-6 py-3 font-medium text-white shadow-md shadow-[var(--color-accent)]/30 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-accent-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] sm:w-auto text-center"
              >
                Email me
              </a>
              {profile.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[var(--color-border)] px-6 py-3 font-medium transition-transform duration-200 hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] sm:w-auto text-center"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--color-border)] px-6 py-3 font-medium transition-transform duration-200 hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] sm:w-auto text-center"
              >
                Download CV
              </Link>
            </div>
          </div>
        </SectionFadeIn>

        <footer className="mt-4 border-t border-[var(--color-border)] bg-[var(--color-surface)]/50 px-6 py-10 text-center text-sm text-[var(--color-text-muted)]">
          <p className="font-medium text-[var(--color-text)]">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="mt-1 text-xs opacity-80">Built with Next.js</p>
        </footer>
      </main>
      <BackToTop />
    </>
  );
}
