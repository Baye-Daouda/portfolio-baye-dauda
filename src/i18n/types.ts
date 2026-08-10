import type { Locale } from "./config";

export type ProjectLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ProjectCaseStudy = {
  problem: string;
  contribution: string;
  outcome: string;
};

export type TrustCompany = {
  name: string;
  url?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  highlights: string[];
  role: string;
  tags: string[];
  year: string;
  featured?: boolean;
  caseStudy?: ProjectCaseStudy;
  inProduction?: boolean;
  productionUrl?: string;
  downloadLinks?: ProjectLink[];
  links: ProjectLink[];
  images?: string[];
};

export type ExperienceItem = {
  id: string;
  title: string;
  company: string;
  companyUrl?: string;
  period: string;
  description: string[];
  tags: string[];
};

export type EducationItem = {
  degree: string;
  school: string;
  schoolUrl?: string;
  period: string;
  note: string;
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type NavItem = {
  id: string;
  label: string;
};

export type AboutSegment = {
  text: string;
  highlight?: boolean;
};

export type AboutParagraph = AboutSegment[];

export type ImpactStat = {
  value: string;
  label: string;
  description: string;
};

export type Dictionary = {
  locale: Locale;
  ui: {
    skipToContent: string;
    mainContent: string;
    heroGreeting: string;
    viewProjects: string;
    downloadCv: string;
    otherProjects: string;
    showMoreProjects: string;
    showLessProjects: string;
    inProductionBadge: string;
    linkProduction: string;
    linkDownload: string;
    keyHighlights: string;
    close: string;
    openInNewTab: string;
    contactMe: string;
    contactIntro: string;
    contactEm: string;
    contactOutline: string;
    contactSoft: string;
    footerRights: string;
    footerRole: string;
    footerBuilt: string;
    cv: string;
    switchLanguage: string;
    expertiseDomains: string;
    trustedBy: string;
    caseStudyProblem: string;
    caseStudyContribution: string;
    caseStudyOutcome: string;
    featuredEm: string;
    featuredOutline: string;
    featuredSoft: string;
  };
  metadata: {
    title: string;
    description: string;
    keywords: string[];
    ogLocale: string;
  };
  profile: {
    name: {
      first: string;
      middle: string;
      last: string;
      line1: string;
      line2: string;
      full: string;
    };
    title: string;
    subtitle: string;
    domains: string[];
    trustLine: string;
    trustCompanies: TrustCompany[];
    sidebarBio: string;
    sidebarMeta: string;
    headline: string;
    heroNote: string;
    /** Texte court dédié à la section CV (pas le pitch marketing). */
    cvIntro: string;
    email: string;
    location: string;
    cvUrl: string;
    social: {
      github: string;
      linkedin: string;
    };
  };
  navItems: NavItem[];
  aboutParagraphs: AboutParagraph[];
  impact: ImpactStat[];
  projects: Project[];
  experience: ExperienceItem[];
  education: EducationItem[];
  skillGroups: SkillGroup[];
};
