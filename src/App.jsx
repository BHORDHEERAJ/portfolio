import { useMemo } from "react";
import Background from "./components/Background";
import Avatar from "./components/Avatar";
import Container from "./components/Container";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ProjectCard from "./components/ProjectCard";
import Reveal from "./components/Reveal";
import Section from "./components/Section";
import Timeline from "./components/Timeline";
import useScrollSpy from "./hooks/useScrollSpy";
import profile from "./data/profile";

function App() {
  const sections = useMemo(
    () => [
      { id: "home", label: "Home" },
      { id: "about", label: "About" },
      { id: "skills", label: "Skills" },
      { id: "experience", label: "Experience" },
      { id: "projects", label: "Projects" },
      { id: "contact", label: "Contact" },
    ],
    []
  );

  const scrollSpyOptions = useMemo(() => ({ rootMargin: "-30% 0px -60% 0px" }), []);
  const sectionIds = useMemo(() => sections.map((s) => s.id), [sections]);
  const activeSection = useScrollSpy(sectionIds, scrollSpyOptions);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-cyan-300/40 selection:text-slate-950 dark:bg-slate-950 dark:text-slate-100 dark:selection:bg-cyan-400/30 dark:selection:text-slate-100">
      <Background />
      <Navbar sections={sections} activeSection={activeSection} name={profile.name} />

      <main className="relative">
        <Section id="home" className="pt-24 sm:pt-28">
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Reveal>
                  <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                    <div className="absolute -right-24 -top-24 h-56 w-56 animate-blob rounded-full bg-cyan-400/25 blur-3xl motion-reduce:animate-none dark:bg-cyan-400/15" />
                    <div className="absolute -bottom-24 -left-24 h-56 w-56 animate-blob rounded-full bg-fuchsia-400/20 blur-3xl [animation-delay:1.2s] motion-reduce:animate-none dark:bg-fuchsia-400/15" />

                    <div className="relative">
                      <div className="flex flex-col gap-6 sm:flex-row sm:items-start lg:flex-col">
                        <Avatar
                          src={profile.photoUrl}
                          name={profile.name}
                          size="w-48 h-64 sm:w-52 sm:h-72 lg:w-72 lg:h-96"
                          className="animate-float motion-reduce:animate-none"
                        />

                        <div className="min-w-0">
                          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-300">
                            {profile.name}
                          </h2>
                          <p className="mt-2 text-lg font-semibold">{profile.title}</p>
                          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{profile.location}</p>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {["React", "Laravel", "MySQL", "React Native"].map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-slate-200 bg-white/60 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="mt-4 grid gap-3 text-sm">
                            <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/60 px-4 py-3 dark:border-white/10 dark:bg-white/5">
                              <span className="text-slate-600 dark:text-slate-300">Email</span>
                              <a className="min-w-0 truncate font-semibold hover:underline" href={`mailto:${profile.email}`}>
                                {profile.email}
                              </a>
                            </div>
                            <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/60 px-4 py-3 dark:border-white/10 dark:bg-white/5">
                              <span className="text-slate-600 dark:text-slate-300">Phone</span>
                              <a className="font-semibold hover:underline" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                                {profile.phone}
                              </a>
                            </div>
                            {profile.linkedinUrl ? (
                              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/60 px-4 py-3 dark:border-white/10 dark:bg-white/5">
                                <span className="text-slate-600 dark:text-slate-300">LinkedIn</span>
                                <a
                                  className="font-semibold hover:underline"
                                  href={profile.linkedinUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Profile
                                </a>
                              </div>
                            ) : null}
                          </div>
                        </div>
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        Building fast, reliable apps with React, Laravel and clean APIs. Focused on performance, reusable
                        components, and production deployments.
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-7">
                <Reveal delayMs={60}>
                  <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-sm text-slate-600 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500 motion-reduce:animate-none" />
                    Open to building scalable products
                  </p>
                </Reveal>

                <Reveal delayMs={120}>
                  <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                    Full Stack Developer building{" "}
                    <span className="text-gradient animate-shine motion-reduce:animate-none">scalable</span> web and mobile apps.
                  </h1>
                </Reveal>

                <Reveal delayMs={180}>
                  <p className="mt-3 text-lg text-slate-700 dark:text-slate-300">{profile.summary}</p>
                </Reveal>

                <Reveal delayMs={300}>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href="#projects"
                      className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                    >
                      View Projects
                    </a>
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-white/20"
                    >
                      Contact Me
                    </a>
                  </div>
                </Reveal>

                <Reveal delayMs={360}>
                  <div className="mt-10 grid gap-3 sm:grid-cols-3">
                    {profile.highlights.map((h) => (
                      <div
                        key={h.label}
                        className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20"
                      >
                        <p className="text-2xl font-semibold tracking-tight">{h.value}</p>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{h.label}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </Container>
        </Section>

        <Section id="about" title="About" subtitle="A quick snapshot of what I do and how I build">
          <Container>
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Reveal>
                  <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                    <h3 className="text-lg font-semibold">Professional Summary</h3>
                    <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-300">{profile.longSummary}</p>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  {profile.focusAreas.map((item, idx) => (
                    <Reveal key={item.title} delayMs={idx * 80}>
                      <div className="group h-full rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20">
                        <p className="text-sm font-semibold text-slate-500 dark:text-slate-300">{item.kicker}</p>
                        <h4 className="mt-2 text-lg font-semibold">{item.title}</h4>
                        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{item.text}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </Section>

        <Section id="skills" title="Skills" subtitle="Tools I use to build end-to-end products">
          <Container>
            <div className="grid gap-4 lg:grid-cols-2">
              {Object.entries(profile.skills).map(([group, items], idx) => (
                <Reveal key={group} delayMs={idx * 80}>
                  <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                    <h3 className="text-base font-semibold">{group}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-slate-200 bg-white/60 px-3 py-1 text-sm text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-white/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>

        <Section id="experience" title="Experience" subtitle="Impact-focused work in real products">
          <Container>
            <Reveal>
              <Timeline items={profile.experience} />
            </Reveal>
          </Container>
        </Section>

        <Section id="projects" title="Projects" subtitle="Selected work with measurable results">
          <Container>
            <div className="grid gap-5 lg:grid-cols-3">
              {profile.projects.map((project, idx) => (
                <Reveal key={project.name} delayMs={idx * 80}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>

        <Section id="contact" title="Contact" subtitle="Let's build something reliable and fast">
          <Container>
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Reveal>
                  <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                    <h3 className="text-lg font-semibold">Get in touch</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      Want to collaborate or discuss a role? Send an email and I'll respond as soon as possible.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${profile.email}`}
                        className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                      >
                        Email {profile.email}
                      </a>
                      <a
                        href={`tel:${profile.phone.replace(/\s/g, "")}`}
                        className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-white/20"
                      >
                        Call {profile.phone}
                      </a>
                    </div>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-5">
                <Reveal delayMs={120}>
                  <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-300">
                      Education
                    </h3>
                    <p className="mt-2 text-lg font-semibold">{profile.education.degree}</p>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{profile.education.college}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{profile.education.year}</p>
                  </div>
                </Reveal>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer name={profile.name} />
    </div>
  );
}

export default App;
