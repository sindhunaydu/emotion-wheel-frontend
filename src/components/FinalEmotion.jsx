import { motion } from "framer-motion";

export default function FinalEmotion({ emotions, onRestart }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="text-center space-y-6 mt-12"
    >
      <h2 className="text-2xl font-semibold text-gray-800">
        You are feeling:
      </h2>

      <div className="flex flex-wrap gap-4 justify-center">
        {emotions.map((emotion, index) => (
          <motion.span
            key={index}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="px-5 py-2 bg-green-100 text-gray-800 rounded-xl shadow-sm"
          >
            {emotion.name}
          </motion.span>
        ))}
      </div>

      <p className="mt-6 text-gray-600 italic">
        You showed up for yourself today and that matters more than you think.
      </p>

      <button
        onClick={onRestart}
        className="mt-6 px-6 py-2 bg-gray-200 rounded-xl hover:bg-gray-300 transition"
      >
        Start Over
      </button>
    </motion.div>
  );
}