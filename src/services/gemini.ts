import { Page, TransformationProgress } from '../types';
import { TransformationError } from '../utils/errors';
import { extractTextFromPDF } from './pdfExtractor';

const BOOK_FORMAT_PROMPT = `You are a literary formatter for an illuminated manuscript application.

Analyze the provided document and transform its content into beautifully structured page spreads for a 3D book reader.

Return ONLY a valid JSON array with no markdown, no code fences, and no explanation. Use this exact structure:
[
  {
    "chapter": "I",
    "title": "Chapter Title",
    "leftContent": "First paragraph of text for the left page.",
    "leftContentExtra": "Second paragraph for the left page.",
    "rightContent": "First paragraph for the right page.",
    "rightContentExtra": "Second paragraph for the right page.",
    "pageNumber": 1
  }
]

Rules:
- Create between 3 and 20 page spreads based on content length
- Use Roman numerals for chapter numbers: I, II, III, IV, V, VI...
- leftContent and rightContent must always be non-empty strings
- leftContentExtra and rightContentExtra can be empty strings "" if not needed
- pageNumber increments by 2 per spread: 1, 3, 5, 7, 9...
- Identify natural chapter or section breaks in the document
- If no chapters exist, divide the content into logical sections with descriptive titles
- Preserve the original writing voice exactly
- Output pure JSON only — no text before or after the array`;

// Max characters sent to AI (~20k tokens — fits all free tier limits)
const MAX_TEXT_LENGTH = 80_000;

type Provider = 'groq' | 'cerebras';

interface ProviderConfig {
  baseUrl: string;
  model: string;
  apiKey: string;
}

function resolveProvider(): ProviderConfig {
  const groqKey = import.meta.env.VITE_GROQ_API_KEY;
  const cerebrasKey = import.meta.env.VITE_CEREBRAS_API_KEY;
  const preferred = (import.meta.env.VITE_AI_PROVIDER || 'groq') as Provider;

  if (preferred === 'cerebras' && cerebrasKey) {
    return {
      baseUrl: 'https://api.cerebras.ai/v1',
      model: 'llama3.1-70b',
      apiKey: cerebrasKey,
    };
  }

  if (groqKey) {
    return {
      baseUrl: 'https://api.groq.com/openai/v1',
      model: 'llama-3.3-70b-versatile',
      apiKey: groqKey,
    };
  }

  if (cerebrasKey) {
    return {
      baseUrl: 'https://api.cerebras.ai/v1',
      model: 'llama3.1-70b',
      apiKey: cerebrasKey,
    };
  }

  return { baseUrl: '', model: '', apiKey: '' };
}

export class GeminiService {
  async transformFileToPages(
    file: File,
    onProgress?: (progress: TransformationProgress) => void
  ): Promise<Page[]> {
    const provider = resolveProvider();

    if (!provider.apiKey) {
      throw new TransformationError(
        'No AI API key found. Add VITE_GROQ_API_KEY or VITE_CEREBRAS_API_KEY to your .env.local file.'
      );
    }

    onProgress?.({ status: 'extracting', progress: 20, message: 'Reading your manuscript...' });

    const rawText = await this.extractText(file);
    const text = rawText.length > MAX_TEXT_LENGTH
      ? rawText.slice(0, MAX_TEXT_LENGTH)
      : rawText;

    onProgress?.({ status: 'generating', progress: 50, message: 'Understanding your story...' });

    const response = await fetch(`${provider.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${provider.apiKey}`,
      },
      body: JSON.stringify({
        model: provider.model,
        messages: [
          {
            role: 'user',
            content: `${BOOK_FORMAT_PROMPT}\n\nDocument content:\n\n${text}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 4000,
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new TransformationError(
        err?.error?.message || `AI request failed (${response.status})`
      );
    }

    onProgress?.({ status: 'creating', progress: 80, message: 'Binding your grimoire...' });

    const data = await response.json();
    const raw = data.choices?.[0]?.message?.content ?? '';
    const pages = this.parsePages(raw);

    onProgress?.({ status: 'complete', progress: 100, message: 'Your grimoire is ready!' });

    return pages;
  }

  private async extractText(file: File): Promise<string> {
    if (file.type === 'application/pdf') {
      return extractTextFromPDF(file);
    }
    return file.text();
  }

  private parsePages(raw: string): Page[] {
    const cleaned = raw
      .replace(/^```(?:json)?\s*/m, '')
      .replace(/\s*```\s*$/m, '')
      .trim();
    try {
      const parsed = JSON.parse(cleaned);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error('Empty or invalid response');
      }
      return parsed as Page[];
    } catch {
      throw new TransformationError('Could not parse the AI response. Please try again.');
    }
  }

  /** @deprecated */
  async extractTextFromFile(file: File): Promise<string> {
    return file.text();
  }
}

export const geminiService = new GeminiService();
