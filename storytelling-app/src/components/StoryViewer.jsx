// src/components/StoryViewer.jsx
import React, { useState } from "react";
import { ArrowLeft, Volume2, Square } from "lucide-react";

function StoryViewer({ story, onBack }) {
  const [isReading, setIsReading] = useState(false);

  const handleReadAloud = () => {
    if (!isReading) {
      const utterance = new SpeechSynthesisUtterance(story.content);
      utterance.rate = 1; 
      utterance.pitch = 1;
      speechSynthesis.speak(utterance);
      setIsReading(true);

      utterance.onend = () => setIsReading(false);
    } else {
      speechSynthesis.cancel();
      setIsReading(false);
    }
  };

  return (
    <div>
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-purple-600 mb-4 hover:underline"
      >
        <ArrowLeft size={18} /> Back to Stories
      </button>

      <div className="bg-gradient-to-br from-white to-purple-50 p-6 rounded-2xl shadow-xl border border-purple-100">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-4">{story.title}</h2>
        <p className="text-gray-700 leading-relaxed mb-6">{story.content}</p>

        <button
          onClick={handleReadAloud}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-white shadow-md transition ${
            isReading
              ? "bg-red-500 hover:bg-red-600"
              : "bg-purple-600 hover:bg-purple-700"
          }`}
        >
          {isReading ? <Square size={18} /> : <Volume2 size={18} />}
          {isReading ? "Stop Reading" : "Read Aloud"}
        </button>
      </div>
    </div>
  );
}

export default StoryViewer;
