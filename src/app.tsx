import Header from "./components/Header";

export default function App() {
  return (
    <div className="flex items-center justify-center">
      <main className="flex flex-col items-left justify-start p-2 min-h-screen gap-4 w-full bg-gray-100 dark:bg-gray-900">
        <Header />
      </main>
    </div>
  )
}