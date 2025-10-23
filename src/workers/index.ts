/**
 * Workers Entry Point
 *
 * Provides vitest-cucumber functionality for environments without Node.js APIs
 * (Cloudflare Workers, Deno, Bun, etc.)
 *
 * Use `loadFeatureFromText()` instead of `loadFeature()` since there's no
 * filesystem access at runtime.
 *
 * @example
 * ```typescript
 * import { loadFeatureFromText, describeFeature } from '@amiceli/vitest-cucumber/workers';
 *
 * const feature = loadFeatureFromText(featureContent);
 * describeFeature(feature, ({ Scenario }) => { ... });
 * ```
 */

export type {
    Background,
    Feature,
    Rule,
    Scenario,
    ScenarioOutline,
    Step,
} from '../parser/models'
export type { StepTypes } from '../parser/models/step'
export {
    defineSteps,
    getVitestCucumberConfiguration,
    setVitestCucumberConfiguration,
} from '../vitest/configuration'
export { describeFeature } from '../vitest/describe-feature'
export { loadFeatureFromText } from '../vitest/load-feature-from-text'
