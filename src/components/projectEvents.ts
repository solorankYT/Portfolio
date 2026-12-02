/** Event other sections dispatch to bring a project to the front of the projects deck. */
export const SHOW_PROJECT_EVENT = "portfolio:show-project";

export function showProject(id: string) {
  window.dispatchEvent(new CustomEvent<string>(SHOW_PROJECT_EVENT, { detail: id }));
}
