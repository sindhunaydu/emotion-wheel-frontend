import { motion } from "framer-motion";
import { emotionColors } from "../utils/emotionColors";

export default function EmotionLevel({
  title,
  emotions,
  selected,
  setSelected,
  parentSelections
}) {

  const toggleEmotion = (emotion) => {
    if (selected.includes(emotion)) {
      setSelected(selected.filter(e => e !== emotion));
    } else {
      setSelected([...selected, emotion]);
    }
  };

  const getFamilyColor = (emotion) => {
    if (!parentSelections || parentSelections.length === 0) {
      return emotionColors[emotion.name] || null;
    }

    for (let parent of parentSelections) {
      if (parent.children?.includes(emotion)) {
        return emotionColors[parent.name] || null;
      }

      for (let child of parent.children || []) {
        if (child.children?.includes(emotion)) {
          return emotionColors[parent.name] || null;
        }
      }
    }

    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <h2 className="text-xl font-semibold text-gray-700 text-center">
        {title}
      </h2>

      <div className="flex flex-wrap gap-5 justify-center">
        {emotions.map((emotion, index) => {
          const isSelected = selected.includes(emotion);
          const familyColor = getFamilyColor(emotion);

          const baseColor = familyColor
            ? familyColor.base
            : "bg-gray-100 hover:bg-gray-200";

          const glow = isSelected && familyColor
            ? familyColor.glow
            : "";

          return (
            <motion.button
              key={index}
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
              animate={{
                scale: isSelected ? 1.05 : 1
              }}
              transition={{ type: "spring", stiffness: 300 }}
              onClick={() => toggleEmotion(emotion)}
              className={`relative px-6 py-3 rounded-2xl shadow-sm transition duration-300 ${baseColor} ${glow}`}
            >
              {emotion.name}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}