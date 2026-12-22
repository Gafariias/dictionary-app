import Header from "./components/Header";
import { SearchForm } from "./components/SearchForm";
import WordResult from "./components/WordResult";
import { usePersistentState } from "./hooks/usePersistentState";

export default function App() {
  const [word, setWord] = usePersistentState<string>('word', "");

  return (
    <div className="flex items-center justify-center">
      <main className="flex flex-col items-left justify-start p-4 sm:py-8 sm:max-w-xl min-h-screen gap-4 w-full">
        <Header />

        <SearchForm key={word} initialValue={word} onSearch={setWord} />
        <WordResult word={word} onSearch={setWord} />

        <footer className="flex flex-col">
          <span className="text-text-subtle">source</span>
          <a href="https://en.wiktionary.org/wiki/keyboard">https://en.wiktionary.org/wiki/keyboard</a>
        </footer>
      </main>
    </div>
  )
}