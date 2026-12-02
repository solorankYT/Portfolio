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

type Skill = {
  icon: React.ReactNode;
  name: string;
  /** Brand colour for the icon. */
  color: string;
};

type SkillGroup = { id: string; title: string; skills: Skill[] };

/** Groups shown before "See all skills" is pressed. */
const VISIBLE_GROUPS = 2;

const groups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { icon: <SiHtml5 />, name: "HTML5", color: "text-orange-500" },
      { icon: <FaJs />, name: "JavaScript", color: "text-yellow-400" },
      { icon: <SiReact />, name: "React", color: "text-cyan-400" },
      { icon: <SiTypescript />, name: "TypeScript", color: "text-blue-500" },
      { icon: <SiNextdotjs />, name: "Next.js", color: "text-zinc-100" },
      { icon: <SiVuedotjs />, name: "Vue.js", color: "text-emerald-500" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { icon: <SiNodedotjs />, name: "Node.js", color: "text-green-500" },
      { icon: <FaPhp />, name: "PHP", color: "text-indigo-400" },
      { icon: <SiLaravel />, name: "Laravel", color: "text-red-500" },
      { icon: <SiMysql />, name: "MySQL", color: "text-sky-400" },
      { icon: <SiExpress />, name: "Express.js", color: "text-gray-300" },
      { icon: <Database />, name: "MSSQL", color: "text-rose-400" },
      { icon: <SiOracle />, name: "Oracle SQL", color: "text-red-600" },
    ],
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    skills: [
      { icon: <SiShopify />, name: "Shopify", color: "text-lime-500" },
      { icon: <Droplet />, name: "Liquid", color: "text-emerald-400" },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    skills: [
      { icon: <FaGithub />, name: "GitHub", color: "text-zinc-200" },
      { icon: <FaLinux />, name: "Linux / Unix", color: "text-yellow-300" },
      { icon: <FaDocker />, name: "Docker", color: "text-blue-400" },
      { icon: <FaAws />, name: "AWS", color: "text-orange-400" },
    ],
  },
  {
    id: "monitoring",
    title: "Monitoring & ITSM",
    skills: [
      { icon: <SiDynatrace />, name: "Dynatrace", color: "text-sky-400" },
      { icon: <SiSplunk />, name: "Splunk", color: "text-lime-400" },
      { icon: <Ticket />, name: "ServiceNow", color: "text-emerald-400" },
    ],
  },
];

const mono = "font-mono";

function SkillChip({ skill }: { skill: Skill }) {
  return (
    <li className="inline-flex min-h-11 items-center gap-2.5 rounded-lg border border-gray-600 bg-gray-900 px-3 py-2 transition-colors duration-200 select-none hover:border-gray-400 motion-safe:animate-[skill-in_0.3s_ease-out_both]">
      <span aria-hidden="true" className={`text-lg leading-none ${skill.color}`}>
        {skill.icon}
      </span>
      <span className="text-sm font-medium text-gray-100">{skill.name}</span>
    </li>
  );
}

function SkillRow({ group, index }: { group: SkillGroup; index: number }) {
  const titleId = `skills-${group.id}`;

  return (
    <section
      aria-labelledby={titleId}
      className="grid gap-3 border-t border-gray-700/70 pt-5 first:border-t-0 first:pt-0 sm:grid-cols-[9.5rem_1fr] sm:gap-6 motion-safe:animate-[skill-in_0.3s_ease-out_both]"
    >
      <h3 id={titleId} className={`${mono} flex items-baseline gap-2 text-xs uppercase tracking-[0.14em] text-gray-300`}>
        <span className="text-gray-500" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        {group.title}
      </h3>
      <ul role="list" className="flex flex-wrap gap-2">
        {group.skills.map((skill) => <SkillChip key={skill.name} skill={skill} />)}
      </ul>
    </section>
  );
}

export default function SkillsSection() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? groups : groups.slice(0, VISIBLE_GROUPS);

  return (
    <div className="w-full">
      <div id="skill-groups" className="space-y-5">
        {visible.map((group, index) => <SkillRow key={group.id} group={group} index={index} />)}
      </div>

      <div className="mt-6 flex justify-center border-t border-gray-700/70 pt-5">
        <button
          type="button"
          aria-expanded={showAll}
          aria-controls="skill-groups"
          onClick={() => setShowAll((value) => !value)}
          className={`${mono} inline-flex min-h-11 items-center gap-2 rounded-full border border-gray-600 px-5 text-xs uppercase tracking-[0.12em] text-gray-200 transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400`}
        >
          {showAll ? "Show less" : "See all skills"}
        </button>
      </div>
    </div>
  );
}
