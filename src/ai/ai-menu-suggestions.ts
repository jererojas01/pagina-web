'use server';

/**
 * @fileOverview An AI agent that provides personalized menu suggestions based on user preferences and past orders.
 *
 * - getMenuSuggestions - A function that returns menu suggestions.
 * - MenuSuggestionsInput - The input type for the getMenuSuggestions function.
 * - MenuSuggestionsOutput - The return type for the getMenuSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MenuSuggestionsInputSchema = z.object({
  preferences: z
    .string()
    .describe('The customer\u0027s dietary preferences and restrictions.'),
  pastOrders: z
    .string()
    .describe('A list of the customer\u0027s past orders.'),
});
export type MenuSuggestionsInput = z.infer<typeof MenuSuggestionsInputSchema>;

const MenuSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('A list of suggested menu items based on the customer\u0027s preferences and past orders.'),
});
export type MenuSuggestionsOutput = z.infer<typeof MenuSuggestionsOutputSchema>;

export async function getMenuSuggestions(input: MenuSuggestionsInput): Promise<MenuSuggestionsOutput> {
  return menuSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'menuSuggestionsPrompt',
  input: {schema: MenuSuggestionsInputSchema},
  output: {schema: MenuSuggestionsOutputSchema},
  prompt: `You are a helpful AI assistant that provides menu suggestions based on the customer\u0027s preferences and past orders.

  Preferences: {{{preferences}}}
  Past Orders: {{{pastOrders}}}

  Based on the above information, what menu items would you suggest? Please format as a comma separated list.
  `,
});

const menuSuggestionsFlow = ai.defineFlow(
  {
    name: 'menuSuggestionsFlow',
    inputSchema: MenuSuggestionsInputSchema,
    outputSchema: MenuSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
