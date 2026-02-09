import { z } from 'zod'

export const MeasureSchema = z.object({
  title: z.string(),
  detail: z.string(),
  type: z.enum(['realistic', 'costed', 'unlikely', 'unrealistic', 'out_of_scope']),
})

export const ThematicScoreSchema = z.object({
  theme: z.string(),
  score: z.number().min(0).max(10),
})

export const ScoresSchema = z.object({
  coherence: z.number().min(0).max(10),
  soundness: z.number().min(0).max(10),
  resilience: z.number().min(0).max(10),
  pragmatism: z.number().min(0).max(10),
  detail: z.number().min(0).max(10),
})

export const AnalysisSchema = z.object({
  name: z.string(),
  party: z.string(),
  globalScore: z.number().min(0).max(10),
  scores: ScoresSchema,
  thematicScores: z.array(ThematicScoreSchema),
  strengths: z.array(z.string()).min(3).max(3),
  weaknesses: z.array(z.string()).min(3).max(3),
  bestMeasures: z.array(MeasureSchema).min(2).max(4),
  worstMeasures: z.array(MeasureSchema).min(2).max(4),
  contradictions: z.array(z.string()),
  blindSpots: z.array(z.string()),
  verdict: z.string(),
})

export type Analysis = z.infer<typeof AnalysisSchema>
export type Measure = z.infer<typeof MeasureSchema>
export type Scores = z.infer<typeof ScoresSchema>
