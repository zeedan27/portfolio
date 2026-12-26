import "./styles/tokens.css";
import { heroData } from "./data/portfolioData.js";
import { initHeroSpotlight } from "./components/heroSpotlight.js";

function runSafe(label, fn) {
  try {
    return fn();
  } catch (err) {
    console.error(`[portfolio] Failed to initialize ${label}:`, err);
    return undefined;
  }
}

export function bootstrap() {
  runSafe("heroSpotlight", () => initHeroSpotlight(heroData));
}

bootstrap();
