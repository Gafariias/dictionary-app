import type { DictionaryEntry } from "../types/dictionary";

const BASE_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en';

export class WordNotFoundError extends Error {}

export async function fetchWord(word: string, signal?: AbortSignal): Promise<DictionaryEntry[]> {
    const res = await fetch(`${BASE_URL}/${encodeURIComponent(word.trim())}`, { signal });

    if (res.status === 404) throw new WordNotFoundError(`Word "${word}" not found`);
    if (!res.ok) throw new Error(`Failed to fetch word "${word}": ${res.statusText}`);

    return res.json()
}