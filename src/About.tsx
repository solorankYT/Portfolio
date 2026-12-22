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
    company: "Independent, remote",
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
    <li className="grid gap-x-10 gap-y-3 border-t border-gray-800 py-10 first:border-t-0 first:pt-0 lg:grid-cols-[11rem_minmax(0,1fr)]">
      <div className="text-gray-400 lg:pt-1">
        <p className={current ? "font-medium text-gray-100" : undefined}>
          {formatMonth(experience.start)} to {experience.end ? formatMonth(experience.end) : "present"}
        </p>
        <p>{formatLength(experience.start, experience.end)}</p>
      </div>

      <div>
        <h3 className="text-2xl font-bold leading-tight text-white">{experience.title}</h3>
        <p className="mt-1 text-lg font-medium text-yellow-400">{experience.company}</p>

        <ul className="mt-4 max-w-[68ch] list-disc space-y-1.5 pl-5 text-lg leading-relaxed text-gray-300 marker:text-gray-600">
          {experience.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
        </ul>

        <ul role="list" aria-label="Tools and technologies" className="mt-5 flex flex-wrap gap-2">
          {experience.stack.map((item) => (
            <li key={item} className="rounded-md bg-gray-800 px-2.5 py-1 text-sm text-gray-300">{item}</li>
          ))}
        </ul>

        {related.length > 0 && (
          <div className="mt-6">
            <p className="text-gray-400">Projects from this role</p>
            <ul role="list" className="mt-2 flex flex-wrap gap-2">
              {related.map((project) => (
                <li key={project.id}>
                  <a
                    href="#projects"
                    onClick={(event) => {
                      event.preventDefault();
                      showProject(project.id);
                    }}
                    className="inline-flex min-h-11 items-center rounded-lg border border-gray-600 px-3.5 py-1.5 font-medium text-gray-100 transition-colors hover:border-yellow-400 hover:text-yellow-400"
                  >
                    {project.title.split(/\s[–—]\s/)[0]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </li>
  );
}

export default function About() {
  return (
    <ol role="list">
      {experiences.map((experience) => (
        <ExperienceItem key={experience.title} experience={experience} />
      ))}
    </ol>
  );
}
