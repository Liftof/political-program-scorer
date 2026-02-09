# Political Program Scorer

CLI tool that analyzes political programs using Claude AI. Feed it a political program, get back a structured JSON analysis with scores, strengths, weaknesses, and more.

![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Claude](https://img.shields.io/badge/Claude-API-orange) ![License](https://img.shields.io/badge/License-MIT-green)

## How it works

1. You provide a political program as a text file
2. The tool sends it to Claude with a standardized evaluation prompt
3. Claude analyzes the program across 5 criteria and 5 thematic domains
4. The output is validated against a strict Zod schema
5. You get a structured JSON analysis

## Evaluation Criteria

| Criterion | What it measures |
|-----------|-----------------|
| **Coherence** | Internal consistency, no contradictions |
| **Soundness** | Credible assumptions (budget, law, execution) |
| **Resilience** | Financial plan holds under stress |
| **Pragmatism** | Actionable at the relevant government level |
| **Detail** | Operational precision (timelines, costs, modalities) |

## Quick Start

```bash
# Clone
git clone https://github.com/Liftof/political-program-scorer.git
cd political-program-scorer

# Install
npm install

# Set your API key
export ANTHROPIC_API_KEY=sk-ant-...

# Run on the example program
npx tsx src/index.ts example/program.txt --name "Jane Smith" --party "Progressive Alliance"
```

## Usage

```bash
# Basic usage
npx tsx src/index.ts program.txt

# With candidate info
npx tsx src/index.ts program.txt --name "Candidate Name" --party "Party Name"

# Save to file
npx tsx src/index.ts program.txt -o analysis.json

# Use a specific model
npx tsx src/index.ts program.txt --model claude-opus-4-6
```

## Output Format

The tool outputs a JSON object with:

- `globalScore` -- Average of 5 criteria (0-10)
- `scores` -- Individual criterion scores
- `thematicScores` -- Scores by policy domain
- `strengths` / `weaknesses` -- Top 3 each
- `bestMeasures` / `worstMeasures` -- Key proposals with type tags
- `contradictions` -- Internal inconsistencies
- `blindSpots` -- Topics not addressed
- `verdict` -- One-sentence summary

See `example/output.json` for a complete example.

## Measure Types

| Type | Meaning |
|------|---------|
| `realistic` | Feasible and well-designed |
| `costed` | Includes budget estimates |
| `unlikely` | Possible but improbable |
| `unrealistic` | Not achievable as described |
| `out_of_scope` | Outside the jurisdiction's competencies |

## As a Library

```typescript
import { scoreProgram } from './scorer.js'

const analysis = await scoreProgram(programText, {
  candidateName: 'Jane Smith',
  partyName: 'Progressive Alliance',
  model: 'claude-sonnet-4-5-20250929',
})

console.log(analysis.globalScore) // 7.1
console.log(analysis.verdict)     // "A well-structured program..."
```

## Requirements

- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/)

## License

MIT

## Credits

Built by [@pierbapt](https://x.com/pierbapt). Part of the [Election Lab](https://github.com/Liftof/election-lab) project.
