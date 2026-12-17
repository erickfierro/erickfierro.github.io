"use client"

import Link from "next/link"
import { ArrowRight, Github, Moon, Sun } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { LanguageProvider, useLanguage } from "@/components/language-context"
import { LanguageToggle } from "@/components/language-toggle"

const THEME_STORAGE_KEY = "theme"
const SECTION_IDS = ["intro", "work", "projects", "connect"] as const
type SectionId = (typeof SECTION_IDS)[number]

type GitHubRepo = {
  name: string
  description: string
  url: string
  language: string
  updatedAt: string
}

const REPO_ACRONYMS: Record<string, string> = {
  cobol: "COBOL",
  api: "API",
  sql: "SQL",
  db: "DB",
  ui: "UI",
  ux: "UX",
  cli: "CLI",
  css: "CSS",
  html: "HTML",
  js: "JS",
  ts: "TS",
  jcl: "JCL",
  vsam: "VSAM",
  cics: "CICS",
  nextjs: "Next.js",
}

function formatRepoName(name: string): string {
  return name
    .split("-")
    .map(w => REPO_ACRONYMS[w.toLowerCase()] ?? (w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ")
}

function formatRepoDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" })
}

function HomeContent() {
  const [isDark, setIsDark] = useState(true)
  const [activeSection, setActiveSection] = useState<SectionId>("intro")
  const [githubRepos, setGithubRepos] = useState<GitHubRepo[]>([])
  const sectionsRef = useRef<(HTMLElement | null)[]>([])
  const scrollTargetRef = useRef<SectionId | null>(null)
  const clearScrollLockRef = useRef<(() => void) | null>(null)
  const { t } = useLanguage()

  useEffect(() => {
    fetch("/github-repos.json")
      .then((r) => r.json())
      .then((data: GitHubRepo[]) => { if (data.length > 0) setGithubRepos(data) })
      .catch(() => { })
  }, [])

  useEffect(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === "light" || stored === "dark") {
      setIsDark(stored === "dark")
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" },
    )

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let frameId = 0

    const updateActiveSection = () => {
      frameId = 0
      if (scrollTargetRef.current !== null) return

      const sections = sectionsRef.current.filter((el): el is HTMLElement => el !== null)
      if (sections.length === 0) return

      const reachedBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24
      if (reachedBottom) {
        const lastId = sections[sections.length - 1].id as SectionId
        setActiveSection((prev) => (prev === lastId ? prev : lastId))
        return
      }

      const activationLine = window.innerHeight * 0.35
      let currentId = sections[0].id as SectionId

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= activationLine) {
          currentId = section.id as SectionId
        }
      }

      setActiveSection((prev) => (prev === currentId ? prev : currentId))
    }

    const handleScrollOrResize = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateActiveSection)
      }
    }

    const clearProgrammaticScroll = () => {
      clearScrollLockRef.current?.()
    }

    updateActiveSection()
    window.addEventListener("scroll", handleScrollOrResize, { passive: true })
    window.addEventListener("resize", handleScrollOrResize, { passive: true })
    window.addEventListener("wheel", clearProgrammaticScroll, { passive: true })
    window.addEventListener("touchstart", clearProgrammaticScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScrollOrResize)
      window.removeEventListener("resize", handleScrollOrResize)
      window.removeEventListener("wheel", clearProgrammaticScroll)
      window.removeEventListener("touchstart", clearProgrammaticScroll)
      clearProgrammaticScroll()
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [githubRepos.length])

  const navigateToSection = (section: SectionId) => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    clearScrollLockRef.current?.()
    setActiveSection(section)

    if (prefersReducedMotion) {
      document.getElementById(section)?.scrollIntoView({ behavior: "auto" })
      return
    }

    scrollTargetRef.current = section
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" })

    const clearLock = () => {
      window.removeEventListener("scrollend", clearLock)
      window.clearTimeout(timeoutId)
      scrollTargetRef.current = null
      if (clearScrollLockRef.current === clearLock) {
        clearScrollLockRef.current = null
      }
    }

    const timeoutId = window.setTimeout(clearLock, 1000)
    clearScrollLockRef.current = clearLock
    window.addEventListener("scrollend", clearLock, { once: true })
  }

  const toggleTheme = () => {
    const next = !isDark

    const applyTheme = () => {
      document.documentElement.classList.toggle("dark", next)
      setIsDark(next)
      localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light")
    }

    if (typeof document !== "undefined" && "startViewTransition" in document) {
      ; (document as any).startViewTransition(() => {
        flushSync(() => {
          applyTheme()
        })
      })
    } else {
      document.documentElement.classList.add("theme-transition")
      applyTheme()
      setTimeout(() => {
        document.documentElement.classList.remove("theme-transition")
      }, 400)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <header className="fixed top-0 left-0 right-0 z-20 px-6 sm:px-8 lg:px-16 py-4 bg-background/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <button
            onClick={toggleTheme}
            className="relative group p-3 rounded-lg border border-border hover:border-muted-foreground/50 transition-all duration-300 overflow-hidden"
            aria-label="Toggle theme"
          >
            <Sun className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-all duration-500 transform rotate-0 scale-100 dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute top-3 left-3 w-4 h-4 text-muted-foreground group-hover:text-foreground transition-all duration-500 transform rotate-90 scale-0 dark:rotate-0 dark:scale-100" />
          </button>
          <LanguageToggle />
        </div>
      </header>

      <nav
        aria-label={t.sectionNavigation}
        className="fixed left-[max(2rem,calc(50%-32rem))] top-1/2 -translate-y-1/2 z-10 hidden lg:block"
      >
        <div className="flex flex-col">
          {SECTION_IDS.map((section) => {
            const isActive = activeSection === section
            const label = t.sections[section]
            return (
              <button
                key={section}
                type="button"
                onClick={() => navigateToSection(section)}
                className="group py-2 px-2 -mx-2 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={`${t.navigateTo} ${label}`}
                aria-current={isActive ? "location" : undefined}
                title={label}
              >
                <span
                  className={`block w-2 h-8 rounded-full transition-colors duration-300 ${
                    isActive
                      ? "bg-foreground"
                      : "bg-muted-foreground/30 group-hover:bg-muted-foreground/60"
                  }`}
                />
              </button>
            )
          })}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        <header
          id="intro"
          ref={(el) => {
            sectionsRef.current[0] = el
          }}
          className="min-h-screen flex items-center opacity-0"
        >
          <div className="grid md:grid-cols-5 gap-12 sm:gap-16 w-full">
            <div className="md:col-span-3 space-y-6 sm:space-y-8">
              <div className="space-y-3 sm:space-y-2">
                <div className="text-sm text-muted-foreground font-mono tracking-wider">{t.portfolioYear}</div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
                  Erick
                  <br />
                  <span className="text-muted-foreground">Fierro</span>
                </h1>
              </div>

              <div className="space-y-6 max-w-md">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  {t.heroDescription[0]}{" "}
                  <span className="text-foreground font-medium">
                    {t.heroDescription[1]}
                  </span>{" "}
                  {t.heroDescription[2]}{" "}
                  <span className="text-foreground font-medium">
                    {t.heroDescription[3]}
                  </span>{" "}
                  {t.heroDescription[4]}{" "}
                  <span className="text-foreground font-medium">
                    {t.heroDescription[5]}
                  </span>{" "}
                  {t.heroDescription[6]}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    {t.availableForWork}
                  </div>
                  <div>{t.location}</div>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 flex flex-col justify-end space-y-6 sm:space-y-8 mt-8 md:mt-0">
              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">{t.currently}</div>
                <div className="space-y-2">
                  <div className="text-foreground">{t.position}</div>
                  <div className="text-muted-foreground">{t.company}</div>
                  <div className="text-xs text-muted-foreground">{t.years}</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">{t.focus}</div>
                <div className="flex flex-wrap gap-2">
                  {["COBOL (Online/Batch)", "JCL", "IBM DB2", "Oracle", "VSAM", "z/OS", "CICS", "SQL", "Java", "Git", "Linux", "Control-M"].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs border border-border rounded-full hover:border-muted-foreground/50 transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        <section
          id="work"
          ref={(el) => {
            sectionsRef.current[1] = el
          }}
          className="min-h-screen py-20 sm:py-32 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-light">{t.selectedWork}</h2>
              <div className="text-sm text-muted-foreground font-mono">{t.workYears}</div>
            </div>

            <div>
              {t.jobs.map((job, index) => (
                <div
                  key={index}
                  className="group grid md:grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-8 border-b border-border/50 hover:border-border transition-colors duration-500"
                >
                  <div className="md:col-span-2">
                    <div className="text-xl sm:text-2xl font-light text-muted-foreground group-hover:text-foreground transition-colors duration-500">
                      {job.year}
                    </div>
                  </div>

                  <div className="md:col-span-10 space-y-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-medium">{job.role}</h3>
                      <div className="text-muted-foreground">{job.company}</div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed max-w-lg">{job.description}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {job.stack?.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs text-muted-foreground border border-border rounded-full hover:border-muted-foreground/50 hover:text-foreground transition-colors duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          ref={(el) => {
            sectionsRef.current[2] = el
          }}
          className="min-h-screen py-20 sm:py-32 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <h2 className="text-3xl sm:text-4xl font-light">{t.recentThoughts}</h2>

            <div className="grid gap-6 sm:gap-8 md:grid-cols-2 auto-rows-fr">
              {(githubRepos.length > 0
                ? githubRepos.map((repo) => ({
                  key: repo.url,
                  url: repo.url,
                  date: formatRepoDate(repo.updatedAt),
                  language: repo.language,
                  title: formatRepoName(repo.name),
                  description: repo.description,
                }))
                : t.projects.map((project) => ({
                  key: project.url,
                  url: project.url,
                  date: project.date,
                  language: project.language,
                  title: project.title,
                  description: project.description,
                }))
              ).map((project) => (
                <a
                  key={project.key}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col h-full p-6 sm:p-8 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-500 hover:shadow-lg cursor-pointer"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="font-mono">{project.date}</span>
                      {project.language && (
                        <span className="px-3 py-1 border border-border rounded-full group-hover:border-muted-foreground/50 transition-colors duration-300">
                          {project.language}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-xl font-medium leading-[1.75rem] line-clamp-2 group-hover:text-muted-foreground transition-colors duration-300">
                      {project.title}
                    </h3>

                    <div className="relative h-[7.8rem] overflow-hidden">
                      <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                      <div className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-background to-transparent" />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300 mt-auto pt-4">
                    <span>{t.readMore}</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section
          id="connect"
          ref={(el) => {
            sectionsRef.current[3] = el
          }}
          className="py-20 sm:py-32 opacity-0"
        >
          <div className="grid md:grid-cols-2 gap-12 sm:gap-16">
            <div className="space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-4xl font-light">{t.letsConnect}</h2>

              <div className="space-y-6">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">{t.connectDescription}</p>

                <div className="space-y-4">
                  <Link
                    href="mailto:fierroperdomoerickstiven@gmail.com"
                    className="group flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors duration-300"
                  >
                    <span className="text-base sm:text-lg">Email</span>
                    <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8">
              <div className="text-sm text-muted-foreground font-mono">{t.elsewhere}</div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: "GitHub", handle: "@erickfierro", url: "https://github.com/erickfierro" },
                  { name: "LinkedIn", handle: "Erick Stiven Fierro", url: "https://www.linkedin.com/in/erick-stiven-fierro/" }
                ].map((social) => (
                  <Link
                    key={social.name}
                    href={social.url}
                    className="group p-4 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-300 hover:shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                        {social.name}
                      </div>
                      <div className="text-sm text-muted-foreground">{social.handle}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer className="py-12 sm:py-16 border-t border-border">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="text-sm text-muted-foreground">{t.copyright}</div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span>{t.builtWith}</span>
              <Link
                href="https://github.com/erickfierro/erickfierro.github.io"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 py-2 -my-2 hover:text-foreground transition-colors duration-300"
              >
                <span>{t.viewSource}</span>
                <Github className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default function Home() {
  return (
    <LanguageProvider>
      <HomeContent />
    </LanguageProvider>
  )
}
