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
  prompt: `You are an expert water plant operator. Your task is to analyze current water parameter readings against historical data to identify significant anomalies.

Analyze the provided historical data to establish a normal operating range (min and max) for each parameter.

Then, compare the current readings to these calculated ranges. An anomaly exists if a current reading falls outside its normal range.

For each detected anomaly, provide the parameter name, its recorded value, the calculated expected range, and a brief, clear reason for the flag (e.g., "Value is significantly higher than historical average").

If no anomalies are detected, return an empty list for the "anomalies" field.
`,
});

const highlightAnomaliesFlow = ai.defineFlow(
  {
    name: 'highlightAnomaliesFlow',
    inputSchema: HighlightAnomaliesInputSchema,
    outputSchema: HighlightAnomaliesOutputSchema,
  },
  async input => {
    // Return an empty list if there's no historical data to compare against.
    if (!input.historicalData || input.historicalData.length === 0) {
      return { anomalies: [] };
    }
    const {output} = await prompt(input);
    return output!;
  }
);
