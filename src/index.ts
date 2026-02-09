#!/usr/bin/env node

import { Command } from 'commander'
import { readFileSync, writeFileSync } from 'fs'
import { scoreProgram } from './scorer.js'

const program = new Command()

program
  .name('score-program')
  .description('Analyze a political program using Claude AI')
  .version('1.0.0')
  .argument('<file>', 'Path to a text file containing the political program')
  .option('-n, --name <name>', 'Candidate name')
  .option('-p, --party <party>', 'Party name')
  .option('-o, --output <file>', 'Output file path (default: stdout)')
  .option('-m, --model <model>', 'Claude model to use (default: claude-sonnet-4-5-20250929)')
  .option('-k, --api-key <key>', 'Anthropic API key (default: ANTHROPIC_API_KEY env var)')
  .action(async (file, options) => {
    try {
      const programText = readFileSync(file, 'utf-8')

      if (!programText.trim()) {
        console.error('Error: Program file is empty')
        process.exit(1)
      }

      console.error(`Analyzing program${options.name ? ` for ${options.name}` : ''}...`)
      console.error(`Using model: ${options.model || 'claude-sonnet-4-5-20250929'}`)

      const analysis = await scoreProgram(programText, {
        apiKey: options.apiKey,
        model: options.model,
        candidateName: options.name,
        partyName: options.party,
      })

      const output = JSON.stringify(analysis, null, 2)

      if (options.output) {
        writeFileSync(options.output, output, 'utf-8')
        console.error(`Analysis written to ${options.output}`)
      } else {
        console.log(output)
      }

      console.error(`\nGlobal Score: ${analysis.globalScore}/10`)
      console.error(`Verdict: ${analysis.verdict}`)
    } catch (error) {
      if (error instanceof Error) {
        console.error(`Error: ${error.message}`)
      } else {
        console.error('An unexpected error occurred')
      }
      process.exit(1)
    }
  })

program.parse()
