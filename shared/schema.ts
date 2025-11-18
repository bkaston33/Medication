import { z } from "zod";

// Medication data model for Hope Street Health Center
export const medicationSchema = z.object({
  genericName: z.string(),
  brandNames: z.string(),
  primaryUse: z.string(),
  howToTake: z.string(),
  warnings: z.string(),
  sideEffects: z.string(),
});

export type Medication = z.infer<typeof medicationSchema>;

// Search result type
export type SearchResult = {
  medication: Medication;
  matchScore: number;
};
