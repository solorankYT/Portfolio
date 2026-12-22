import type { ReactNode } from "react";
import { Download } from "lucide-react";
import { CiLocationOn } from "react-icons/ci";
import About from "./About";
import Certificate from "./components/certificate";
import GitHubContribution from "./components/githubContribution";
import HeroWork from "./components/heroWork";
import Projects from "./components/projects";
import SkillsSection from "./components/skillsCarousel";
import { socialLinks } from "./components/socialLinks";

const primaryButton =
  "inline-flex min-h-12 items-center gap-2 rounded-lg bg-yellow-400 px-5 font-semibold text-gray-900 transition-colors hover:bg-yellow-300";
const secondaryButton =
  "inline-flex min-h-12 items-center gap-2 rounded-lg border border-gray-600 px-5 font-semibold text-gray-100 transition-colors hover:border-gray-300 hover:text-white";

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="pt-20 sm:pt-28">
      <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {intro && <p className="mt-2 max-w-[60ch] text-lg text-gray-400">{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-w-0 overflow-x-clip px-5 sm:px-8 md:ml-52 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <main id="main-content" tabIndex={-1}>
          <section
            id="home"
            tabIndex={-1}
            className="grid items-center gap-12 pt-24 md:pt-16 lg:min-h-[min(100dvh,46rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10 lg:pt-10"
          >
            <div>
              <h1 className="text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl">
                Hi, I'm <span className="whitespace-nowrap text-yellow-400">Mark Funa</span>
              </h1>
              <p className="mt-4 text-xl font-medium leading-snug text-gray-200">
                Software engineer specializing in full-stack development
              </p>
              <p className="mt-2 flex items-center text-gray-400">
                <CiLocationOn className="mr-1.5 shrink-0" aria-hidden="true" />
                Quezon City, Philippines
              </p>
              <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-gray-300">
                I've built full-stack applications for hotel reservations and billing, e-commerce
                and inventory, and local government records. I also support enterprise applications
                at Accenture.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className={primaryButton}>View projects</a>
                <a href="/MarkFunaResume.pdf" download className={secondaryButton}>
                  <Download size={18} aria-hidden="true" />
                  Download CV
                </a>
              </div>
            </div>
            <HeroWork />
          </section>

          <Section id="projects" title="Projects" intro="Systems for local businesses and organizations, plus apps I build for myself.">
            <Projects />
          </Section>

          <Section id="experience" title="Experience">
            <About />
          </Section>

          <Section id="skills" title="Skills">
            <SkillsSection />
          </Section>

          <Section id="certificates" title="Certificates">
            <Certificate />
          </Section>

          <Section id="contributions" title="GitHub activity">
            <GitHubContribution />
          </Section>

          <Section id="contact" title="Contact" intro="Have a project or a role in mind? Email is the best way to reach me.">
            <ul role="list" className="flex flex-wrap gap-3">
              {[...socialLinks].reverse().map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className={label === "Email" ? primaryButton : secondaryButton}
                    {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    <Icon aria-hidden="true" className="text-lg" />
                    {label === "Email" ? "Email me" : label}
                    {href.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </Section>
        </main>

        <footer className="mt-20 border-t border-gray-800 py-8 text-gray-400">
          © {new Date().getFullYear()} Mark Funa
        </footer>
      </div>
    </div>
  );
}
