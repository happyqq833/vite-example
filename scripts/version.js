#!/usr/bin/env node

/**
 * Display application version
 * Usage: node scripts/version.js
 */

import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Read package.json
const packageJson = JSON.parse(
    readFileSync(join(__dirname, '../package.json'), 'utf-8')
)

const version = packageJson.version
const name = packageJson.name

console.log(`
╔════════════════════════════════════════╗
║                                        ║
║  📦 ${name.padEnd(33)}  ║
║  🏷️  Version: ${version.padEnd(25)}  ║
║                                        ║
╔════════════════════════════════════════╗
`)

// Export for usage in code
export const APP_VERSION = version
export const APP_NAME = name
