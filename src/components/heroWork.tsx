import type { MouseEvent } from "react";
import { showProject } from "./projectEvents";

const base = `${import.meta.env.BASE_URL}projects/`;

function open(id: string) {
  return (event: MouseEvent) => {
    event.preventDefault();
    showProject(id);
  };
}

const frame = "block overflow-hidden bg-gray-950 shadow-2xl shadow-black/50 transition-transform duration-300 motion-safe:hover:-translate-y-1";

/** Two real projects, with Salapi's mascot standing on its phone. Each opens its card in the projects deck. */
export default function HeroWork() {
  return (
    <div className="relative pb-10 pt-6 sm:pb-14">
      <a href="#projects" onClick={open("labada")} aria-label="See the Labada project" className={`${frame} mr-[12%] rounded-xl border border-gray-700 lg:-ml-2`}>
        <img
          src={`${base}labada-orders.webp`}
          alt="Labada order board for a laundry shop"
          width={1280}
          height={800}
          className="h-auto w-full"
          fetchPriority="high"
        />
      </a>
      <div className="absolute bottom-0 right-0 w-[32%]">
        <img src={`${base}salapi-barya-wave.webp`} alt="" width={420} height={261} className="relative mx-auto -mb-1 h-auto w-[78%]" />
        <a href="#projects" onClick={open("salapi")} aria-label="See the Salapi project" className={`${frame} aspect-[9/16] rounded-[1.4rem] border-4 border-gray-950 ring-1 ring-gray-600`}>
          <img
            src={`${base}salapi-overview.webp`}
            alt="Salapi budgeting app on a phone"
            width={720}
            height={1566}
            className="h-full w-full object-cover object-top"
          />
        </a>
      </div>
    </div>
  );
}
