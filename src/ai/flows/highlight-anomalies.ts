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
  prompt: `You are an expert water plant operator specializing in identifying anomalies in water quality readings.

You are provided with the current day's readings and the historical data for the previous month.

Your task is to identify any readings that are significantly different from the historical data and provide a reason for why they are considered an anomaly.

Consider a value an anomaly if it falls outside of the historical range (min and max) for that parameter.

Current Readings:
{{#each currentReadings}}
  {{@key}}: {{this}}
{{/each}}

Historical Data:
{{#each historicalData}}
  {{#each this}}
    {{@key}}: {{this}}
  {{/each}}
{{/each}}

Output the anomalies in JSON format.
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
