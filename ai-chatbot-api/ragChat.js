import OpenAI from 'openai';
import { vectorStore } from './prepare.js';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/**
 * Perform a single retrieval-augmented chat turn.
 * @param {string} question - The user question (required).
 * @param {object} [opts] - Optional settings.
 * @param {number} [opts.topK=3] - Number of relevant chunks to retrieve.
 * @param {string} [opts.model='gpt-4o-mini'] - Model to use (ChatGPT-style).
 * @returns {Promise<{answer: string, raw: any, contextChunks: Array}>}
 */
export async function chat(question, opts = {}) {
  const { topK = 3, model = 'gpt-4o-mini' } = opts;
  if (!question || typeof question !== 'string') {
    throw new Error('question (string) is required');
  }

  // retrieval
  const relevantChunks = await vectorStore.similaritySearch(question, topK);
  const context = relevantChunks.map((chunk) => chunk.pageContent).join('\n\n');

  const SYSTEM_PROMPT = `You are an assistant for question-answering tasks. Use the following relevant pieces of retrieved context to answer the question. If you don't know the answer, say I don't know.`;

  const userQuery = `Question: ${question}
Relevant context: ${context}
Answer:`;

  // Call OpenAI Chat Completions (ChatGPT-style)
  const completion = await openai.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userQuery },
    ],
  });

  const answer = completion?.choices?.[0]?.message?.content ?? '';

  return { answer, raw: completion, contextChunks: relevantChunks };
}
