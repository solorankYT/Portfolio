import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { projects, type Project, type ProjectCategory, type ProjectImage } from "./projectData";
import { SHOW_PROJECT_EVENT } from "./projectEvents";
import "./projects.css";

const categories = [
  { id: "client", label: "Client work" },
  { id: "personal", label: "Personal" },
] as const;

const MAX_CARD_TAGS = 3;

function assetUrl(file: string) {
  return `${import.meta.env.BASE_URL}projects/${file}`;
}

function isPhone(image: ProjectImage) {
  return image.height > image.width * 1.6;
}

/** Shortest signed distance from the active card, so the deck wraps around. */
function offsetFrom(index: number, active: number, length: number) {
  let offset = index - active;
  if (offset > length / 2) offset -= length;
  if (offset < -length / 2) offset += length;
  return offset;
}

function ProjectArtwork({ image, decorative = false }: { image: ProjectImage; decorative?: boolean }) {
  return (
    <img
      src={assetUrl(image.file)}
      alt={decorative ? "" : image.alt}
      width={image.width}
      height={image.height}
      loading="lazy"
      decoding="async"
    />
  );
}

function ProjectTags({ tags }: { tags: string[] }) {
  return (
    <ul className="project-tags" role="list" aria-label="Project technologies">
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  );
}

function ExternalLinks({ project }: { project: Project }) {
  const { live, mascot, source } = project;
  return (
    <>
      {live && (
        <a href={live} className="project-link project-link--primary" target="_blank" rel="noopener noreferrer">
          {mascot && <img src={assetUrl(mascot.icon)} alt="" width={160} height={89} className="project-link-mascot" />}
          Live site <ArrowUpRight size={15} aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
      {source && (
        <a href={source} className="project-link" target="_blank" rel="noopener noreferrer">
          Source <ArrowUpRight size={15} aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </>
  );
}

function ProjectDialog({ project }: { project: Project }) {
  const dialogTitle = useRef<HTMLHeadingElement>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const { images, summary, tags, title } = project;
  const image = images[imageIndex];

  function changeImage(step: number) {
    setImageIndex((index) => (index + step + images.length) % images.length);
  }

  return (
    <Dialog.Portal>
      <Dialog.Overlay className="project-dialog-overlay" />
      <Dialog.Content
        className="project-dialog"
        aria-modal="true"
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          setImageIndex(0);
          dialogTitle.current?.focus({ preventScroll: true });
        }}
      >
        <header className="project-dialog-header">
          <Dialog.Title className="project-dialog-title" ref={dialogTitle} tabIndex={-1}>
            {title}
          </Dialog.Title>
          <Dialog.Close type="button" className="project-icon-button" aria-label="Close project details">
            <X aria-hidden="true" size={21} />
          </Dialog.Close>
        </header>

        <div className="project-dialog-body" role="region" aria-label="Project details" tabIndex={0}>
          <figure className="project-gallery-image" data-phone={isPhone(image) || undefined}>
            <ProjectArtwork image={image} />
            <figcaption className="project-gallery-caption">
              {image.caption && <span>{image.caption}</span>}
              <a href={assetUrl(image.file)} target="_blank" rel="noopener noreferrer">
                View full-size screenshot <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </figcaption>
          </figure>
          {images.length > 1 && (
            <div className="project-gallery-controls">
              <button type="button" className="project-icon-button" aria-label="Previous screenshot" onClick={() => changeImage(-1)}>
                <ArrowLeft size={17} aria-hidden="true" />
              </button>
              <span aria-live="polite">Image {imageIndex + 1} of {images.length}</span>
              <button type="button" className="project-icon-button" aria-label="Next screenshot" onClick={() => changeImage(1)}>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          )}
          <Dialog.Description className="project-dialog-summary">{summary}</Dialog.Description>
          <ProjectTags tags={tags} />
          <div className="project-actions">
            <ExternalLinks project={project} />
          </div>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

function ProjectCard({ project, active }: { project: Project; active: boolean }) {
  const { id, images, badges = [], category, mascot, summary, tags, title } = project;
  const extraTags = tags.length - MAX_CARD_TAGS;

  return (
    <Dialog.Root>
      <article className="project-card" aria-labelledby={`project-${id}-title`} aria-hidden={!active || undefined} inert={!active}>
        <ul className="project-badges" role="list" aria-label="Highlights">
          <li className="project-badge project-badge--solid">
            {category === "client" ? "Client project" : "Personal project"}
          </li>
          {badges.map((badge) => (
            <li key={badge} className={`project-badge${badge === "Live" ? " project-badge--live" : ""}`}>{badge}</li>
          ))}
        </ul>

        <div className="project-cover" data-phone={isPhone(images[0]) || undefined}>
          <ProjectArtwork image={images[0]} decorative />
          {mascot && <img src={assetUrl(mascot.cover)} alt="" width={420} height={261} className="project-cover-mascot" loading="lazy" />}
        </div>

        <h3 id={`project-${id}-title`}>{title}</h3>
        <p className="project-card-summary">{summary}</p>

        <ul className="project-tags project-tags--compact" role="list" aria-label="Project technologies">
          {tags.slice(0, MAX_CARD_TAGS).map((tag) => <li key={tag}>{tag}</li>)}
          {extraTags > 0 && <li aria-label={`and ${extraTags} more`}>+{extraTags}</li>}
        </ul>

        <div className="project-actions">
          <Dialog.Trigger asChild>
            <button type="button" className="project-link project-link--details">
              Details <ArrowRight size={15} aria-hidden="true" />
              <span className="sr-only">: {title}</span>
            </button>
          </Dialog.Trigger>
          <ExternalLinks project={project} />
        </div>
      </article>
      <ProjectDialog project={project} />
    </Dialog.Root>
  );
}

/** Pixels a pointer must travel before a press becomes a drag (so clicks still work). */
const DRAG_THRESHOLD = 6;

type Drag = { pointerId: number; startX: number; step: number; dragging: boolean };

function ProjectDeck({ items, initialId }: { items: Project[]; initialId?: string }) {
  const [active, setActive] = useState(() => Math.max(0, items.findIndex((project) => project.id === initialId)));
  const [progress, setProgress] = useState(0);
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);
  const count = items.length;

  function go(step: number) {
    setActive((index) => (((index + step) % count) + count) % count);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowLeft") { event.preventDefault(); go(-1); }
    if (event.key === "ArrowRight") { event.preventDefault(); go(1); }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    suppressClick.current = false;
    if (event.button !== 0 || count < 2) return;
    const slot = event.currentTarget.querySelector<HTMLElement>(".project-slot");
    // One card width of travel moves the deck by roughly two cards.
    const step = Math.max((slot?.offsetWidth ?? 320) * 0.5, 120);
    drag.current = { pointerId: event.pointerId, startX: event.clientX, step, dragging: false };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if (!current || current.pointerId !== event.pointerId) return;
    const dx = event.clientX - current.startX;
    if (!current.dragging) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      current.dragging = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    setProgress(-dx / current.step);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const current = drag.current;
    if (!current || current.pointerId !== event.pointerId) return;
    drag.current = null;
    if (!current.dragging) return;

    suppressClick.current = true;
    const moved = -(event.clientX - current.startX) / current.step;
    let steps = Math.round(moved);
    // A short, deliberate flick still moves one card.
    if (steps === 0 && Math.abs(moved) > 0.12) steps = Math.sign(moved);
    setProgress(0);
    if (!cancelled && steps !== 0) go(steps);
  }

  return (
    <div className="project-carousel" role="region" aria-label="Projects" aria-roledescription="carousel" onKeyDown={onKeyDown}>
      <div
        className="project-deck"
        data-dragging={progress !== 0 || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(event) => endDrag(event)}
        onPointerCancel={(event) => endDrag(event, true)}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (!suppressClick.current) return;
          suppressClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
      >
        {items.map((project, index) => {
          const offset = offsetFrom(index, active, count);
          const distance = Math.abs(offset);
          const position = Math.max(-2, Math.min(2, offset - progress));
          const style = {
            "--offset": position,
            "--distance": Math.abs(position),
            zIndex: 10 - Math.round(Math.abs(position) * 2),
          } as CSSProperties;

          return (
            <div
              key={project.id}
              className="project-slot"
              data-position={offset === 0 ? "active" : distance === 1 ? "side" : "hidden"}
              style={style}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
            >
              <ProjectCard project={project} active={offset === 0} />
              {distance === 1 && (
                <button
                  type="button"
                  className="project-slot-select"
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={() => setActive(index)}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="project-controls">
        <button type="button" className="project-icon-button" aria-label="Previous project" onClick={() => go(-1)}>
          <ArrowLeft size={17} aria-hidden="true" />
        </button>
        <p className="project-counter" aria-live="polite">
          <span className="sr-only">Project </span>
          <strong>{active + 1}</strong>
          <span aria-hidden="true"> / </span>
          <span className="sr-only"> of </span>
          {count}
        </p>
        <button type="button" className="project-icon-button" aria-label="Next project" onClick={() => go(1)}>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default function Projects() {
  const [category, setCategory] = useState<ProjectCategory>("client");
  const [request, setRequest] = useState<{ id: string; key: number } | null>(null);

  useEffect(() => {
    const onShow = (event: Event) => {
      const project = projects.find(({ id }) => id === (event as CustomEvent<string>).detail);
      if (!project) return;
      setCategory(project.category);
      setRequest((previous) => ({ id: project.id, key: (previous?.key ?? 0) + 1 }));
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener(SHOW_PROJECT_EVENT, onShow);
    return () => window.removeEventListener(SHOW_PROJECT_EVENT, onShow);
  }, []);

  return (
    <div className="portfolio-projects">
      <div className="project-category" role="group" aria-label="Project category">
        {categories.map(({ id, label }) => (
          <button type="button" key={id} aria-pressed={category === id} onClick={() => { setCategory(id); setRequest(null); }}>
            {label}
            <span className="project-category-count">{projects.filter((project) => project.category === id).length}</span>
          </button>
        ))}
      </div>
      <ProjectDeck
        key={`${category}-${request?.key ?? 0}`}
        items={projects.filter((project) => project.category === category)}
        initialId={request?.id}
      />
    </div>
  );
}
