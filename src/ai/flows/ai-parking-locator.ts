'use server';

/**
 * @fileOverview A parking location suggestion AI agent.
 *
 * - suggestParkingLocations - A function that suggests parking locations.
 * - SuggestParkingLocationsInput - The input type for the suggestParkingLocations function.
 * - SuggestParkingLocationsOutput - The return type for the suggestParkingLocations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestParkingLocationsInputSchema = z.object({
  location: z.string().describe('The desired location for parking.'),
  time: z.string().describe('The desired time for parking (e.g., 2 PM, 5:30 PM).'),
  preferences: z
    .string()
    .optional()
    .describe(
      'Parking preferences (e.g., covered, EV charging, close to entrance). Separate preferences with commas.'
    ),
});
export type SuggestParkingLocationsInput = z.infer<
  typeof SuggestParkingLocationsInputSchema
>;

const SuggestParkingLocationsOutputSchema = z.object({
  parkingSuggestions: z
    .array(z.string())
    .describe('A list of suggested parking locations based on the input criteria.'),
  reasoning: z.string().describe('The AI reasoning for its suggestions.'),
});
export type SuggestParkingLocationsOutput = z.infer<
  typeof SuggestParkingLocationsOutputSchema
>;

export async function suggestParkingLocations(
  input: SuggestParkingLocationsInput
): Promise<SuggestParkingLocationsOutput> {
  return suggestParkingLocationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestParkingLocationsPrompt',
  input: {schema: SuggestParkingLocationsInputSchema},
  output: {schema: SuggestParkingLocationsOutputSchema},
  prompt: `You are an AI assistant designed to suggest the best parking locations based on user input.

  The user will provide a desired location, time, and parking preferences.
  Your goal is to provide a list of parking suggestions and explain your reasoning.

  Location: {{{location}}}
  Time: {{{time}}}
  {{#if preferences}}
  Preferences: {{{preferences}}}
  {{/if}}

  Consider these factors when making your suggestions:
  - Proximity to the desired location
  - Availability at the specified time
  - Alignment with the user's preferences (covered, EV charging, etc.)

  Return the parking suggestions and explain your reasoning clearly and concisely.
  `,
});

const suggestParkingLocationsFlow = ai.defineFlow(
  {
    name: 'suggestParkingLocationsFlow',
    inputSchema: SuggestParkingLocationsInputSchema,
    outputSchema: SuggestParkingLocationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
