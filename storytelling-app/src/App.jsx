import React, { useState } from 'react';
import './styles.css';

const stories = [
  {
    title: "The Magical Forest 🌲✨",
    preview: "Once upon a time in a magical forest, 🦄 fairies danced under moonlight 🌙 and a...",
    full: "Once upon a time in a magical forest, 🦄 fairies danced under moonlight 🌙 and a gentle breeze carried their laughter through the trees. The forest sparkled with hidden magic, waiting to be discovered.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Adventures in Space 🚀🌌",
    preview: "Captain Leo soared through the stars, meeting alien friends 👽 and discovering...",
    full: "Captain Leo soared through the stars, meeting alien friends 👽, dodging meteors, and discovering new planets. His spaceship, The Galaxy Explorer, hummed with excitement.",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "The Talking Cat 🐱💬",
    preview: "Mittens, the clever cat, whispered secrets of the ancient city 🏰✨ while sipping...",
    full: "Mittens, the clever cat, whispered secrets of the ancient city 🏰✨ while sipping tea on a velvet cushion. Every meow held ancient knowledge passed down for centuries.",
    image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Mystery of the Hidden Key 🔑🔍",
    preview: "Detective Zara found a key that unlocked hidden worlds 🌌🕵️‍♀️. Each door revea...",
    full: "Detective Zara found a key that unlocked hidden worlds 🌌🕵️‍♀️. Each door revealed a new mystery: talking mirrors, floating books, and stairs that led to the clouds.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Journey to the Enchanted Lake 🌊🧚‍♀️",
    preview: "Ella discovered a shimmering lake where water sprites danced and sang...",
    full: "Ella discovered a shimmering lake where water sprites danced and sang under the moonlight. The enchanted waters held secrets of ancient magic and endless dreams.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "The Clockmaker’s Secret 🕰️🔧",
    preview: "In a tiny workshop, the clockmaker built time machines that could alter fate...",
    full: "In a tiny workshop, the clockmaker built time machines that could alter fate. Each tick and tock was a step closer to rewriting history or fixing mistakes.",
    image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Luna and the Star Garden 🌟🌙",
    preview: "Luna tended a secret garden where stars bloomed like flowers in the night...",
    full: "Luna tended a secret garden where stars bloomed like flowers in the night. Each star held a wish from someone far away, glowing with hope and magic.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80"
  },
  // New stories
  {
    title: "The Whispering Wind 🌬️🍃",
    preview: "A gentle breeze carried ancient stories and secrets across the valleys...",
    full: "A gentle breeze carried ancient stories and secrets across the valleys. The wind whispered to those who listened, revealing forgotten tales of heroes and magic.",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "The Secret Library 📚🔮",
    preview: "Hidden deep beneath the city lies a library filled with enchanted books...",
    full: "Hidden deep beneath the city lies a library filled with enchanted books that could transport readers into magical worlds. Every page held a new adventure waiting to begin.",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Coral Kingdom Underwater 🐠🏰",
    preview: "Beneath the waves, a kingdom of coral and colorful fish thrived with vibrant life...",
    full: "Beneath the waves, a kingdom of coral and colorful fish thrived with vibrant life. Princess Marina ruled the underwater realm with kindness and curiosity.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
  }
];

const App = () => {
  const [selectedStory, setSelectedStory] = useState(null);

  const readAloud = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
  };

  const goBack = () => {
    setSelectedStory(null);
    speechSynthesis.cancel();
  };

  return (
    <div className="app">
      <h1 className="main-title">Storybook Library 📚</h1>

      {selectedStory ? (
        <div className="story-view">
          <h2 className="story-title">{selectedStory.title}</h2>
          {selectedStory.image && (
            <img
              src={selectedStory.image}
              alt={selectedStory.title}
              className="story-image"
              loading="lazy"
            />
          )}
          <p className="story-full">{selectedStory.full}</p>
          <div className="story-buttons">
            <button className="read-btn" onClick={() => readAloud(selectedStory.full)}>
              🔊 Read Aloud
            </button>
            <button className="back-btn" onClick={goBack}>
              🔙 Back to Stories
            </button>
          </div>
        </div>
      ) : (
        <div className="story-grid">
          {stories.map((story, index) => (
            <div
              key={index}
              className="story-card"
              onClick={() => setSelectedStory(story)}
            >
              {story.image && (
                <img
                  src={story.image}
                  alt={story.title}
                  className="story-thumbnail"
                  loading="lazy"
                />
              )}
              <h3>{story.title}</h3>
              <p>{story.preview}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
