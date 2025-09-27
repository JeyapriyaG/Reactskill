// src/components/StoryList.jsx
import React from "react";
import { motion } from "framer-motion";

function StoryList({ stories, onSelect }) {
  return (
    <div className="grid gap-4">
      {stories.length > 0 ? (
        stories.map((story) => (
          <motion.div
            key={story.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(story)}
            className="cursor-pointer p-5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg transform hover:scale-105 transition duration-300"
          >
            <h2 className="text-xl font-semibold">{story.title}</h2>
            <p className="text-sm opacity-90">{story.description}</p>
          </motion.div>
        ))
      ) : (
        <p className="text-gray-500 text-center">No stories found.</p>
      )}
    </div>
  );
}

export default StoryList;
