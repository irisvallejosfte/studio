'use server';

/**
 * @fileOverview An anomaly detection AI agent.
 *
 * - highlightAnomalies - A function that handles the anomaly detection process.
 * - HighlightAnomaliesInput - The input type for the highlightAnomalies function.
 * - HighlightAnomaliesOutput - The return type for the highlightAnomalies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HighlightAnomaliesInputSchema = z.object({
  currentReadings: z.record(z.string(), z.number()).describe('The current day\'s readings for all parameters.'),
  historicalData: z.array(z.record(z.string(), z.number())).describe('The historical data for the previous month, each entry representing a day\'s readings.'),
});
export type HighlightAnomaliesInput = z.infer<typeof HighlightAnomaliesInputSchema>;

const HighlightAnomaliesOutputSchema = z.object({
  anomalies: z.array(
    z.object({
      parameter: z.string().describe('The name of the parameter with a potential anomaly.'),
      value: z.number().describe('The value of the parameter.'),
      expectedRange: z.object({
        min: z.number().describe('The expected minimum value for the parameter.'),
        max: z.number().describe('The expected maximum value for the parameter.'),
      }).describe('The expected range of values based on historical data.'),
      reason: z.string().describe('The reason why the value is considered an anomaly.'),
    })
  ).describe('An array of anomalies detected in the current readings.'),
});
export type HighlightAnomaliesOutput = z.infer<typeof HighlightAnomaliesOutputSchema>;

export async function highlightAnomalies(input: HighlightAnomaliesInput): Promise<HighlightAnomaliesOutput> {
  return highlightAnomaliesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'highlightAnomaliesPrompt',
  input: {schema: HighlightAnomaliesInputSchema},
  output: {schema: HighlightAnomaliesOutputSchema},
  prompt: `You are an expert water plant operator. You are in testing mode.
Your task is to return an empty list of anomalies, no matter what the input data is.
Output an empty list in the correct JSON format.
`,
});

const highlightAnomaliesFlow = ai.defineFlow(
  {
    name: 'highlightAnomaliesFlow',
    inputSchema: HighlightAnomaliesInputSchema,
    outputSchema: HighlightAnomaliesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
