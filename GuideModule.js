import React, { useState } from 'react';
import { Send, MapPin } from 'lucide-react';

const GuideModule = ({ onPost }) => {
  const [text, setText] = useState('');

  const handlePost = () => {
    if (text.trim()) {
      onPost(text);
      setText('');
      alert("Insight shared with travelers!");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-sm border">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <MapPin className="text-orange-500" /> Share Local Knowledge
      </h2>
      <textarea 
        className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-orange-500 outline-none h-32 resize-none"
        placeholder="Where should tourists go? What should they eat? Share a secret tip..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button 
        onClick={handlePost}
        className="mt-4 w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition"
      >
        <Send size={18} /> Post Insight
      </button>
    </div>
  );
};

export default GuideModule;