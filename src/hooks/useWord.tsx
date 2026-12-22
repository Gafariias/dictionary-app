import { useQuery } from "@tanstack/react-query";
import { fetchWord, WordNotFoundError } from "../services/dictionaryApi";

export function useWord(word: string) {
  return useQuery({
    queryKey: ["word", word.toLowerCase()],
    queryFn: ({ signal }) => fetchWord(word, signal),
    enabled: word.trim().length > 0,
    retry: (count, error) => !(error instanceof WordNotFoundError) && count < 2,
    staleTime: Infinity, // definições de dicionário quase não mudam
  });
}