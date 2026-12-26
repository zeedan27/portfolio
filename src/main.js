import "./styles/tokens.css";
import "./styles/sections.css";
import "./styles/bookshelf.css";
import { navLinks, heroData, aboutData, scenarioBooks, flagshipProjectsData, engineeringCraftData } from "./data/portfolioData.js";
import { initNav } from "./components/navController.js";
import { initHeroSpotlight } from "./components/heroSpotlight.js";
import { renderAbout, renderFlagshipProjects } from "./components/flagshipProjects.js";
import { renderScenarioBookshelf } from "./components/scenarioBookshelf.js";
import { renderEngineeringCraft } from "./components/engineeringCraft.js";

function runSafe(label, fn) {
  try {
    return fn();
  } catch (err) {
    console.error(`[portfolio] Failed to initialize ${label}:`, err);
    return undefined;
  }
}

export function bootstrap() {
  runSafe("navController", () => initNav({ links: navLinks }));
  runSafe("heroSpotlight", () => initHeroSpotlight(heroData));
  runSafe("about", () => renderAbout("about-mount", aboutData));
  runSafe("scenarioBookshelf", () => renderScenarioBookshelf("stories-mount", scenarioBooks));
  runSafe("flagshipProjects", () => renderFlagshipProjects("projects-mount", flagshipProjectsData));
  runSafe("engineeringCraft", () => renderEngineeringCraft("craft-mount", engineeringCraftData));
}

bootstrap();
