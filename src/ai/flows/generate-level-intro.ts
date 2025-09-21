'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate a short introduction to each level of the game.
 *
 * The flow takes a level number as input and returns a descriptive text about the level's theme and challenges.
 * @param {GenerateLevelIntroInput} input - The input object containing the level number.
 * @returns {Promise<GenerateLevelIntroOutput>} - A promise that resolves to an object containing the generated level introduction text.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLevelIntroInputSchema = z.object({
  levelNumber: z.number().describe('The number of the level to generate an introduction for.'),
});

export type GenerateLevelIntroInput = z.infer<typeof GenerateLevelIntroInputSchema>;

const GenerateLevelIntroOutputSchema = z.object({
  levelIntro: z.string().describe('A short introduction to the level, describing its theme and challenges.'),
});

export type GenerateLevelIntroOutput = z.infer<typeof GenerateLevelIntroOutputSchema>;

export async function generateLevelIntro(input: GenerateLevelIntroInput): Promise<GenerateLevelIntroOutput> {
  return generateLevelIntroFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLevelIntroPrompt',
  input: {schema: GenerateLevelIntroInputSchema},
  output: {schema: GenerateLevelIntroOutputSchema},
  prompt: `You are a game master creating a dungeon level introduction for the game Dungeon Dive.
  The current level number is {{{levelNumber}}}.
  Create a short, immersive introduction to the level, describing its unique theme, challenges, and any notable monsters or obstacles the player might face.
  The introduction should be no more than 50 words.
`,
});

const generateLevelIntroFlow = ai.defineFlow(
  {
    name: 'generateLevelIntroFlow',
    inputSchema: GenerateLevelIntroInputSchema,
    outputSchema: GenerateLevelIntroOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
