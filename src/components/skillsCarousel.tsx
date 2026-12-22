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

type Skill = {
  icon: React.ReactNode;
  name: string;
  /** Brand colour for the icon. */
  color: string;
};

type SkillGroup = { id: string; title: string; skills: Skill[] };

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

export default function SkillsSection() {
  return (
    <dl>
      {groups.map(({ id, title, skills }) => (
        <div key={id} className="grid gap-x-10 gap-y-3 border-t border-gray-800 py-5 first:border-t-0 first:pt-0 lg:grid-cols-[11rem_minmax(0,1fr)]">
          <dt className="text-lg text-gray-400">{title}</dt>
          <dd>
            <ul role="list" className="flex flex-wrap gap-x-7 gap-y-3">
              {skills.map(({ icon, name, color }) => (
                <li key={name} className="inline-flex items-center gap-2.5 text-lg font-medium text-gray-100">
                  <span aria-hidden="true" className={`text-xl leading-none ${color}`}>{icon}</span>
                  {name}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
