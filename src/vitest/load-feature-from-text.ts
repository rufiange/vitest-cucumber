import type { Feature } from '../parser/models/feature'
import { GherkinParser, type ParserOptions } from '../parser/parser'
import { getVitestCucumberConfiguration } from './configuration'

/**
 * Load a feature from text content (no filesystem access)
 *
 * This function works in any JavaScript runtime, including those
 * without Node.js APIs (Cloudflare Workers, Deno, Bun, etc.)
 *
 * @param featureContent - The .feature file content as a string
 * @param options - Parser options
 * @returns Parsed feature object
 */
export function loadFeatureFromText(
    featureContent: string,
    options?: ParserOptions,
): Feature {
    const parser = new GherkinParser(getVitestCucumberConfiguration(options))

    featureContent.split(/\r?\n|\r|\n/g).forEach((line) => {
        parser.addLine(line)
    })

    return parser.finish()[0]
}
