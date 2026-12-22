import Header from "./components/Header";
import { SearchForm } from "./components/SearchForm";

export default function App() {
  return (
    <div className="flex items-center justify-center">
      <main className="flex flex-col items-left justify-start p-4 sm:py-8 sm:max-w-xl min-h-screen gap-4 w-full">
        <Header />
        <SearchForm onSearch={(word) => console.log(word)} />
      </main>
    </div>
  )
}