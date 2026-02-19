import { useEffect, useState } from "react";
import EmotionLevel from "./EmotionLevel";
import FinalEmotion from "./FinalEmotion";

export default function EmotionWheel() {
  const [tree, setTree] = useState(null);

  const [level1, setLevel1] = useState([]);
  const [level2, setLevel2] = useState([]);
  const [level3, setLevel3] = useState([]);

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetch("/emotions.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load emotions.json");
        return res.json();
      })
      .then(setTree)
      .catch((err) => console.error(err));
  }, []);

  if (!tree) return <div className="text-center mt-10">Loading...</div>;

  const topLevel = tree.children || [];
  const secondLevelOptions = level1.flatMap(e => e.children || []);
  const thirdLevelOptions = level2.flatMap(e => e.children || []);

  const handleLevel1Change = (newSelection) => {
    setLevel1(newSelection);
    setLevel2([]);
    setLevel3([]);
  };

  const handleLevel2Change = (newSelection) => {
    setLevel2(newSelection);
    setLevel3([]);
  };

  const handleLevel3Change = (newSelection) => {
    setLevel3(newSelection);
  };

  const handleSubmit = () => {
    if (level3.length > 0) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <FinalEmotion
        emotions={level3}
        onRestart={() => {
          setLevel1([]);
          setLevel2([]);
          setLevel3([]);
          setSubmitted(false);
        }}
      />
    );
  }

  return (
    <div className="w-full max-w-3xl space-y-12">
      <EmotionLevel
        title="Select what feels closest to your experience"
        emotions={topLevel}
        selected={level1}
        setSelected={handleLevel1Change}
        parentSelections={[]}   // no parent
        />

      {level1.length > 0 && (
       <EmotionLevel
        title="Go a little deeper"
        emotions={secondLevelOptions}
        selected={level2}
        setSelected={handleLevel2Change}
        parentSelections={level1}
        />
      )}

      {level2.length > 0 && (
        <EmotionLevel
        title="Refine it further"
        emotions={thirdLevelOptions}
        selected={level3}
        setSelected={handleLevel3Change}
        parentSelections={level1}
        />
      )}

      {level3.length > 0 && (
        <div className="text-center">
          <button
            onClick={handleSubmit}
            className="px-8 py-3 rounded-2xl bg-rose-200 text-gray-800 font-semibold shadow-sm hover:bg-rose-300 transition"
          >
            Submit
          </button>
        </div>
      )}
    </div>
  );
}