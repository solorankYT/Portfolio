import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Activity, ThemeInput } from "react-activity-calendar";
import { getContributionDays } from "./githubContributionData";

const profileUrl = "https://github.com/solorankYT";
const contributionsUrl = "https://github-contributions-api.jogruber.de/v4/SolorankYT";
/** Empty days blend into the panel; busy days build up to the portfolio's yellow accent. */
const accentTheme: ThemeInput = {
  dark: ["#273142", "#5b4a12", "#8f7111", "#c99c0d", "#facc15"],
};
const BLOCK_MARGIN = 3;
const MIN_BLOCK = 9;
const MAX_BLOCK = 12;
const WEEKS_IN_YEAR = 53;
const numberFormat = new Intl.NumberFormat("en-US");

/** Fit the calendar to the available width: the full year on wide screens, the most recent weeks on narrow ones. */
function fitCalendar(width: number, data: Activity[]) {
  const fullYearBlock = Math.floor((width - (WEEKS_IN_YEAR - 1) * BLOCK_MARGIN) / WEEKS_IN_YEAR);
  if (fullYearBlock >= MIN_BLOCK) return { blockSize: Math.min(fullYearBlock, MAX_BLOCK), data };

  const weeks = Math.max(1, Math.floor((width + BLOCK_MARGIN) / (MIN_BLOCK + BLOCK_MARGIN)) - 1);
  return { blockSize: MIN_BLOCK, data: data.slice(-weeks * 7) };
}

type Calendar = typeof import("react-activity-calendar")["ActivityCalendar"];
type CalendarState =
  | { status: "loading" | "unavailable" }
  | { status: "ready"; data: Activity[]; year: number; Calendar: Calendar };

export default function GitHubContribution() {
  const section = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CalendarState>({ status: "loading" });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const element = section.current;
    if (!element || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = section.current;
    if (!element) return;

    const controller = new AbortController();
    const loadContributions = async () => {
      try {
        const year = new Date().getFullYear();
        const response = await fetch(`${contributionsUrl}?y=${year}`, { signal: controller.signal });
        if (!response.ok) throw new Error("Contributions request failed");

        const data = getContributionDays(await response.json(), year);
        if (data.length === 0) throw new Error("No current-year contributions were returned");

        const { ActivityCalendar } = await import("react-activity-calendar");
        if (!controller.signal.aborted) setState({ status: "ready", data, year, Calendar: ActivityCalendar });
      } catch {
        if (!controller.signal.aborted) setState({ status: "unavailable" });
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      void loadContributions();
      return () => controller.abort();
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      void loadContributions();
    }, { rootMargin: "240px" });
    observer.observe(element);

    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);

  const total = state.status === "ready" ? state.data.reduce((sum, day) => sum + day.count, 0) : 0;
  const fitted = state.status === "ready" && width > 0 ? fitCalendar(width, state.data) : null;
  const partial = fitted !== null && state.status === "ready" && fitted.data.length < state.data.length;

  return (
    <div ref={section} className="text-gray-300">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-400">
        <p>
          {state.status === "ready" ? (
            <>
              <span className="text-gray-100">{numberFormat.format(total)}</span> contributions in {state.year}
            </>
          ) : state.status === "loading" ? (
            <span role="status">Loading contributions…</span>
          ) : (
            <span role="status">Contributions are unavailable right now</span>
          )}
        </p>
        <a
          className="inline-flex min-h-11 items-center gap-1 normal-case tracking-normal text-gray-300 transition-colors hover:text-yellow-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="sr-only">View GitHub profile: </span>@solorankYT
          <ArrowUpRight size={14} aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>

      {state.status === "ready" && fitted && (
        <>
          <a
            className="block font-mono text-gray-500"
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
          >
            <state.Calendar
              data={fitted.data}
              theme={accentTheme}
              colorScheme="dark"
              blockSize={fitted.blockSize}
              blockMargin={BLOCK_MARGIN}
              blockRadius={2}
              fontSize={11}
              hideTotalCount
              hideColorLegend
            />
          </a>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-gray-500">
            <span>{partial ? "Recent months" : "\u00a0"}</span>
            <span className="flex items-center gap-1.5" aria-hidden="true">
              Less
              {accentTheme.dark?.map((color) => (
                <span key={color} className="h-2.5 w-2.5 rounded-[2px]" style={{ backgroundColor: color }} />
              ))}
              More
            </span>
          </div>
        </>
      )}
    </div>
  );
}
