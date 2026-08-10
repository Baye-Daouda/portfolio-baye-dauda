import type { Project, ProjectLink } from "@/i18n/types";

/** Passe à true quand les URLs prod / GitHub / APK seront prêtes. */
export const PROJECT_LINKS_CLICKABLE = true;

export function isMobileAppProject(project: Project) {
  return project.category.toLowerCase().includes("mobile");
}

export function getProjectLinks(
  project: Project,
  productionLabel: string,
): ProjectLink[] {
  if (isMobileAppProject(project)) {
    return project.downloadLinks ?? [];
  }

  const downloads = project.downloadLinks ?? [];
  const githubLinks = [...project.links];
  const result: ProjectLink[] = [...downloads];

  if (project.productionUrl) {
    result.push({
      label: productionLabel,
      href: project.productionUrl,
      external: true,
    });
  }

  return [...result, ...githubLinks];
}

export function getProjectDownloadLinks(project: Project): ProjectLink[] {
  return project.downloadLinks ?? [];
}
