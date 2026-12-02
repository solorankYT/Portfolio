import { ArrowUpRight } from "lucide-react";
import { projects } from "./components/projectData";
import { showProject } from "./components/projectEvents";

type Experience = {
  title: string;
  company: string;
  /** First month in the role, as YYYY-MM. */
  start: string;
  /** Last month in the role, as YYYY-MM; omit while it is the current role. */
  end?: string;
  stack: string[];
  responsibilities: string[];
  /** Portfolio project ids that came out of this role. */
  projectIds?: string[];
};

const experiences: Experience[] = [
  {
    title: "Associate Software Engineer",
    company: "Accenture",
    start: "2026-05",
    stack: ["Oracle SQL", "Microsoft SQL Server", "Unix/Linux", "ServiceNow", "Splunk", "Dynatrace"],
    responsibilities: [
      "Provide production support and resolve application incidents using ServiceNow.",
      "Monitor applications and analyze logs with Splunk and Dynatrace.",
      "Query Oracle SQL and Microsoft SQL Server to validate records and diagnose issues.",
      "Use Unix/Linux to run scripts and troubleshoot production applications.",
    ],
  },
  {
    title: "Freelance Full-Stack Developer",
    company: "Independent · Remote",
    start: "2025-06",
    stack: ["React", "TypeScript", "Node.js", "Laravel", "MySQL", "Shopify"],
    responsibilities: [
      "Develop and deploy full-stack web applications for clients.",
      "Design database schemas to support client workflows.",
      "Diagnose and resolve bugs in deployed applications.",
    ],
    projectIds: ["labada", "diamonds-and-studs", "fresh-connection", "barangay-ims"],
  },
  {
    title: "Software Developer Intern",
    company: "UP Information Technology Development Center",
    start: "2024-09",
    end: "2024-12",
    stack: ["PHP", "Laravel", "Spatie", "Tenancy"],
    responsibilities: [
      "Helped migrate a legacy PHP application to Laravel.",
      "Integrated authentication and access control for internal systems using Spatie and Tenancy.",
    ],
  },
];

const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

function parseMonth(value: string) {
  const [year, month] = value.split("-").map(Number);
  return { year, month };
}

function formatMonth(value: string) {
  const { year, month } = parseMonth(value);
  return monthFormat.format(new Date(Date.UTC(year, month - 1, 1)));
}

/** Length of a role in whole months, counting both the first and last month. */
function formatLength(start: string, end?: string) {
  const from = parseMonth(start);
  const today = new Date();
  const to = end ? parseMonth(end) : { year: today.getFullYear(), month: today.getMonth() + 1 };
  const months = Math.max(1, (to.year - from.year) * 12 + (to.month - from.month) + 1);
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years && `${years} yr${years > 1 ? "s" : ""}`, rest && `${rest} mo${rest > 1 ? "s" : ""}`]
    .filter(Boolean)
    .join(" ");
}

function ExperienceItem({ experience }: { experience: Experience }) {
  const current = !experience.end;
  const related = (experience.projectIds ?? [])
    .map((id) => projects.find((project) => project.id === id))
    .filter((project) => project !== undefined);

  return (
    <li className="relative pl-8 sm:pl-10">
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1.5 h-[11px] w-[11px] -translate-x-1/2 rounded-full ring-4 ring-gray-800 ${
          current ? "bg-yellow-400" : "bg-gray-500"
        }`}
      />

      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-400">
        <span>
          {formatMonth(experience.start)} — {experience.end ? formatMonth(experience.end) : "Present"}
        </span>
        <span aria-hidden="true" className="text-gray-600">·</span>
        <span>{formatLength(experience.start, experience.end)}</span>
        {current && (
          <span className="rounded-full border border-yellow-400/40 px-2 py-0.5 text-[10px] text-yellow-400">Current</span>
        )}
      </p>

      <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">{experience.title}</h3>
      <p className="mt-0.5 font-medium text-yellow-400">{experience.company}</p>

      <ul role="list" aria-label="Tools and technologies" className="mt-4 flex flex-wrap gap-1.5">
        {experience.stack.map((item) => (
          <li key={item} className="rounded-md border border-gray-600 bg-gray-900 px-2 py-0.5 font-mono text-[11px] text-gray-300">
            {item}
          </li>
        ))}
      </ul>

      <ul className="mt-4 space-y-2 text-gray-300 leading-relaxed">
        {experience.responsibilities.map((responsibility) => (
          <li key={responsibility} className="relative pl-5">
            <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-px w-2.5 bg-gray-500" />
            {responsibility}
          </li>
        ))}
      </ul>

      {related.length > 0 && (
        <div className="mt-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-gray-400">Projects from this role</p>
          <ul role="list" className="mt-2 flex flex-wrap gap-2">
            {related.map((project) => (
              <li key={project.id}>
                <a
                  href="#projects"
                  onClick={(event) => {
                    event.preventDefault();
                    showProject(project.id);
                  }}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-gray-600 px-3 text-sm font-medium text-gray-100 transition-colors hover:border-yellow-400 hover:text-yellow-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                >
                  {project.title.split(/\s[–—]\s/)[0]}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

export default function About() {
  return (
    <ol className="relative ml-1.5 space-y-10 border-l border-gray-700">
      {experiences.map((experience) => (
        <ExperienceItem key={experience.title} experience={experience} />
      ))}
    </ol>
  );
}
