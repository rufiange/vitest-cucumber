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

export { loadFeatureFromText } from '../vitest/load-feature'
export { describeFeature } from '../vitest/describe-feature'
export {
    getVitestCucumberConfiguration,
    setVitestCucumberConfiguration,
    defineSteps,
} from '../vitest/configuration'

export type {
    Feature,
    Scenario,
    ScenarioOutline,
    Background,
    Step,
    Rule,
} from '../parser/models'

export type { StepTypes } from '../parser/models/step'
