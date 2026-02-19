import EmotionWheel from "./components/EmotionWheel";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-10 text-gray-800">
        How Are You Feeling?
      </h1>
      <EmotionWheel />
    </div>
  );
}