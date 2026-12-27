import "./styles/tokens.css";
import "./styles/sections.css";
import "./styles/bookshelf.css";
import {
  navLinks,
  heroData,
  aboutData,
  scenarioBooks,
  flagshipProjectsData,
  engineeringCraftData,
  workflowsSection,
  skillsData,
  archiveRepos,
  contactData
} from "./data/portfolioData.js";
import { initNav } from "./components/navController.js";
import { initHeroSpotlight } from "./components/heroSpotlight.js";
import { renderAbout, renderFlagshipProjects } from "./components/flagshipProjects.js";
import { renderScenarioBookshelf } from "./components/scenarioBookshelf.js";
import { renderEngineeringCraft } from "./components/engineeringCraft.js";
import { renderWorkflowCanvas } from "./components/workflowCanvas.js";
import { renderStack, renderClosing } from "./components/stackAndContact.js";

function runSafe(label, fn, failures) {
  try {
    return fn();
  } catch (err) {
    failures.push(label);
    console.error(`[portfolio] Failed to initialize ${label}:`, err);
    return undefined;
  }
}

export function bootstrap() {
  const failures = [];
  const cleanups = [];

  const register = (result) => {
    if (typeof result === "function") {
      cleanups.push(result);
    }
  };

  register(runSafe("navController", () => initNav({ links: navLinks }), failures));
  register(runSafe("heroSpotlight", () => initHeroSpotlight(heroData), failures));
  register(runSafe("about", () => renderAbout("about-mount", aboutData), failures));
  register(runSafe("scenarioBookshelf", () => renderScenarioBookshelf("stories-mount", scenarioBooks), failures));
  register(runSafe("flagshipProjects", () => renderFlagshipProjects("projects-mount", flagshipProjectsData), failures));
  register(runSafe("engineeringCraft", () => renderEngineeringCraft("craft-mount", engineeringCraftData), failures));
  register(runSafe("workflowCanvas", () => renderWorkflowCanvas("workflows-mount", workflowsSection), failures));
  register(runSafe("stack", () => renderStack("stack-mount", skillsData, archiveRepos), failures));
  register(runSafe("contact", () => renderClosing("contact-mount", contactData), failures));

  if (typeof document !== "undefined" && document.documentElement) {
    if (failures.length > 0) {
      document.documentElement.setAttribute("data-bootstrap-errors", failures.join(","));
    } else {
      document.documentElement.removeAttribute("data-bootstrap-errors");
    }
  }

  return { ok: failures.length === 0, failures, cleanups };
}

if (typeof document !== "undefined") {
  const result = bootstrap();
  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      for (const cleanup of result.cleanups) {
        cleanup();
      }
    });
  }
}
