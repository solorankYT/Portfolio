import {
  FaJs,
  FaPhp,
  FaDocker,
  FaAws,
  FaGithub,
  FaLinux,
} from "react-icons/fa";

import {
  SiHtml5,
  SiLaravel,
  SiMysql,
  SiNodedotjs,
  SiReact,
  SiTypescript,
  SiVuedotjs,
  SiOracle,
  SiNextdotjs,
  SiExpress,
  SiShopify,
  SiDynatrace,
  SiSplunk,
} from "react-icons/si";
import { Database, Droplet, Ticket } from "lucide-react";

import { useState } from "react";
import { projects } from "./projectData";

type Level = "core" | "familiar";

type Skill = {
  icon: React.ReactNode;
  name: string;
  /** Brand colour for the icon. */
  color: string;
  level: Level;
  /** Project tags that count as using this skill (matched case-insensitively, version numbers ignored). */
  matches?: string[];
};

type SkillGroup = { id: string; title: string; skills: Skill[] };

const groups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { icon: <SiHtml5 />, name: "HTML5", color: "text-orange-500", level: "core", matches: ["HTML"] },
      { icon: <FaJs />, name: "JavaScript", color: "text-yellow-400", level: "core", matches: ["JavaScript"] },
      { icon: <SiReact />, name: "React", color: "text-cyan-400", level: "core", matches: ["React"] },
      { icon: <SiTypescript />, name: "TypeScript", color: "text-blue-500", level: "core", matches: ["TypeScript"] },
      { icon: <SiNextdotjs />, name: "Next.js", color: "text-zinc-100", level: "familiar", matches: ["Next.js"] },
      { icon: <SiVuedotjs />, name: "Vue.js", color: "text-emerald-500", level: "familiar", matches: ["Vue", "Vue.js"] },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { icon: <SiNodedotjs />, name: "Node.js", color: "text-green-500", level: "core", matches: ["Node.js"] },
      { icon: <FaPhp />, name: "PHP", color: "text-indigo-400", level: "core", matches: ["PHP", "Laravel"] },
      { icon: <SiLaravel />, name: "Laravel", color: "text-red-500", level: "core", matches: ["Laravel"] },
      { icon: <SiMysql />, name: "MySQL", color: "text-sky-400", level: "core", matches: ["MySQL"] },
      { icon: <SiExpress />, name: "Express.js", color: "text-gray-300", level: "core", matches: ["Express", "Express.js"] },
      { icon: <Database />, name: "MSSQL", color: "text-rose-400", level: "core", matches: ["MSSQL", "SQL Server"] },
      { icon: <SiOracle />, name: "Oracle SQL", color: "text-red-600", level: "familiar", matches: ["Oracle SQL"] },
    ],
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    skills: [
      { icon: <SiShopify />, name: "Shopify", color: "text-lime-500", level: "core", matches: ["Shopify"] },
      { icon: <Droplet />, name: "Liquid", color: "text-emerald-400", level: "core", matches: ["Liquid"] },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    skills: [
      { icon: <FaGithub />, name: "GitHub", color: "text-zinc-200", level: "core" },
      { icon: <FaLinux />, name: "Linux / Unix", color: "text-yellow-300", level: "core" },
      { icon: <FaDocker />, name: "Docker", color: "text-blue-400", level: "familiar", matches: ["Docker"] },
      { icon: <FaAws />, name: "AWS", color: "text-orange-400", level: "familiar", matches: ["AWS"] },
    ],
  },
  {
    id: "monitoring",
    title: "Monitoring & ITSM",
    skills: [
      { icon: <SiDynatrace />, name: "Dynatrace", color: "text-sky-400", level: "core" },
      { icon: <SiSplunk />, name: "Splunk", color: "text-lime-400", level: "core" },
      { icon: <Ticket />, name: "ServiceNow", color: "text-emerald-400", level: "core" },
    ],
  },
];

const familiarCount = groups.reduce(
  (total, group) => total + group.skills.filter((skill) => skill.level === "familiar").length,
  0,
);

const normalize = (tag: string) => tag.toLowerCase().replace(/\s+\d+(\.\d+)*$/, "").trim();

function projectCount(skill: Skill) {
  if (!skill.matches) return 0;
  const wanted = new Set(skill.matches.map(normalize));
  return projects.filter((project) => project.tags.some((tag) => wanted.has(normalize(tag)))).length;
}

const mono = "font-mono";

function SkillChip({ skill }: { skill: Skill }) {
  const count = projectCount(skill);
  const core = skill.level === "core";
  const usage = count > 0 ? `used in ${count} project${count === 1 ? "" : "s"}` : "";

  return (
    <li
      title={[skill.name, core ? "core stack" : "familiar", usage].filter(Boolean).join(" · ")}
      className={`
        group inline-flex min-h-11 items-center gap-2.5 rounded-lg border px-3 py-2
        transition-colors duration-200 select-none motion-safe:animate-[skill-in_0.3s_ease-out_both]
        ${core
          ? "border-gray-600 bg-gray-900 hover:border-gray-400"
          : "border-dashed border-gray-700 bg-transparent hover:border-gray-500"}
      `}
    >
      <span
        aria-hidden="true"
        className={`text-lg leading-none ${skill.color} ${core ? "" : "opacity-60 group-hover:opacity-100"} transition-opacity`}
      >
        {skill.icon}
      </span>
      <span className={`text-sm font-medium ${core ? "text-gray-100" : "text-gray-400 group-hover:text-gray-200"}`}>
        {skill.name}
      </span>
      {count > 0 && (
        <span aria-hidden="true" className={`${mono} rounded bg-gray-800 px-1.5 py-0.5 text-[10px] text-gray-400`}>
          ×{count}
        </span>
      )}
      <span className="sr-only">
        , {core ? "core skill" : "familiar"}{usage && `, ${usage}`}
      </span>
    </li>
  );
}

function SkillRow({ group, index, showAll }: { group: SkillGroup; index: number; showAll: boolean }) {
  const titleId = `skills-${group.id}`;
  const core = group.skills.filter((skill) => skill.level === "core");
  const familiar = group.skills.filter((skill) => skill.level === "familiar");

  return (
    <section aria-labelledby={titleId} className="grid gap-3 border-t border-gray-700/70 pt-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
      <h3 id={titleId} className={`${mono} flex items-baseline gap-2 text-xs uppercase tracking-[0.14em] text-gray-300`}>
        <span className="text-gray-500" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        {group.title}
      </h3>
      <ul role="list" className="flex flex-wrap gap-2">
        {(showAll ? [...core, ...familiar] : core).map((skill) => <SkillChip key={skill.name} skill={skill} />)}
      </ul>
    </section>
  );
}

export default function SkillsSection() {
  const [showAll, setShowAll] = useState(false);

  return (
    <div className="w-full">
      <ul
        role="list"
        aria-label="Legend"
        className={`${mono} mb-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.12em] text-gray-400`}
      >
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-3 rounded-[3px] border border-gray-500 bg-gray-900" /> Core stack
        </li>
        {showAll && (
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-3 w-3 rounded-[3px] border border-dashed border-gray-600" /> Familiar
          </li>
        )}
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="rounded bg-gray-800 px-1.5 py-0.5 text-[10px] normal-case tracking-normal">×n</span> Projects using it
        </li>
      </ul>

      <div id="skill-groups" className="space-y-5">
        {groups.map((group, index) => <SkillRow key={group.id} group={group} index={index} showAll={showAll} />)}
      </div>

      <div className="mt-6 flex justify-center border-t border-gray-700/70 pt-5">
        <button
          type="button"
          aria-expanded={showAll}
          aria-controls="skill-groups"
          onClick={() => setShowAll((value) => !value)}
          className={`${mono} inline-flex min-h-11 items-center gap-2 rounded-full border border-gray-600 px-5 text-xs uppercase tracking-[0.12em] text-gray-200 transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400`}
        >
          {showAll ? "Core stack only" : <>See all skills <span className="text-gray-500">+{familiarCount}</span></>}
        </button>
      </div>
    </div>
  );
}
