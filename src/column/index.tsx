/* eslint-disable react-refresh/only-export-components -- file ini adalah barrel data, bukan komponen React */
import projects, {
  PROJECT_CATEGORIES,
  ALL_PROJECTS_FILTER,
  featuredProjects,
  otherProjects,
  getProjectByIdentifier,
} from "./default/projectData";
import certificates from "./default/certificateData";
import portfolioPresentation from "./default/presentationData";
import datagweh from "./default/cv.json";

export {
  projects,
  featuredProjects,
  otherProjects,
  PROJECT_CATEGORIES,
  ALL_PROJECTS_FILTER,
  getProjectByIdentifier,
  certificates,
  portfolioPresentation,
  datagweh,
};
export type {
  Project,
  ProjectCategory,
  ProjectFilter,
  ProjectStatus,
  ProjectTechnology,
  ProjectFeature,
  WorkflowStep,
  ProjectContributions,
  ProjectRepository,
  ProjectChallenge,
  ProjectResult,
  ProjectScreenshot,
} from "./default/projectData";
export type { Certificate } from "./default/certificateData";
export type { PortfolioPresentation } from "./default/presentationData";
