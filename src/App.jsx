import EmotionWheel from "./components/EmotionWheel";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center p-8">
      <main className="flex flex-1 flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-10 text-gray-800">
          How Are You Feeling?
        </h1>
        <EmotionWheel />
      </main>

      <footer className="pt-8">
        <a
          href="https://theeasilybored.com/"
          target="_blank"
          rel="noreferrer"
          className="text-sm font-semibold text-gray-600 transition-colors hover:text-gray-900"
        >
          Made by The Easily Bored ↗
        </a>
      </footer>
    </div>
  );
}
