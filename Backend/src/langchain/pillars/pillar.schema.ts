import { z } from "zod";


// 1. Define the structure the AI must return
const PillarSchema = z.object({
  pillarTitle: z.string().describe("Title of the pillar"),
  pillarObjective: z.string().describe("The objective of the pillar, not more than 50 words"),
});


export const PillarsSchema = z.object({
  pillars: z.array(PillarSchema).describe("List of recommended content pillars"),
});