import React, { useState } from 'react';
import { Search as SearchIcon, Globe, ArrowRight, Loader2, Link as LinkIcon } from 'lucide-react';
import { searchMusicKnowledge } from '../services/geminiService';

interface GroundingSource {
    web?: {
        uri: string;
        title: string;
    }
}

const Search: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<{ text: string; grounding: GroundingSource[] } | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setResult(null);

    const data = await searchMusicKnowledge(query);
    setResult({
        text: data.text,
        grounding: data.grounding as GroundingSource[]
    });
    setIsSearching(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4 py-10">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-studio-accent to-studio-highlight">
          WLD Intelligence
        </h1>
        <p className="text-studio-subtext text-lg max-w-2xl mx-auto">
          The search engine for the music industry. Powered by Gemini AI with real-time web grounding.
        </p>
      </div>

      <form onSubmit={handleSearch} className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <SearchIcon className="h-6 w-6 text-studio-subtext group-focus-within:text-studio-accent transition" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about music history, artist stats, or industry news..."
          className="block w-full pl-12 pr-4 py-4 bg-studio-800 border border-studio-700 rounded-full leading-5 text-white placeholder-studio-subtext focus:outline-none focus:ring-2 focus:ring-studio-accent focus:border-transparent transition shadow-lg text-lg"
        />
        <button
          type="submit"
          disabled={isSearching}
          className="absolute inset-y-2 right-2 px-6 bg-studio-700 hover:bg-studio-600 text-white rounded-full font-medium transition flex items-center"
        >
          {isSearching ? <Loader2 className="animate-spin" /> : <ArrowRight />}
        </button>
      </form>

      {result && (
        <div className="animate-fade-in space-y-6">
            {/* AI Answer Card */}
            <div className="bg-studio-800 rounded-2xl p-8 border border-studio-700 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-studio-accent to-studio-highlight"></div>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
                    <Globe size={20} className="text-studio-highlight" />
                    WLD Summary
                </h2>
                <div className="prose prose-invert max-w-none">
                    <p className="text-lg leading-relaxed text-gray-200 whitespace-pre-line">{result.text}</p>
                </div>
            </div>

            {/* Grounding Sources */}
            {result.grounding && result.grounding.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.grounding.map((chunk, index) => {
                         if (!chunk.web) return null;
                         return (
                            <a 
                                key={index} 
                                href={chunk.web.uri} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-start p-4 bg-studio-800/50 hover:bg-studio-700 border border-studio-700 rounded-xl transition group"
                            >
                                <div className="p-2 bg-studio-900 rounded-lg mr-3 group-hover:bg-studio-highlight/20 transition">
                                    <LinkIcon size={16} className="text-studio-subtext group-hover:text-studio-highlight" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-white group-hover:text-studio-accent transition line-clamp-1">
                                        {chunk.web.title}
                                    </h4>
                                    <p className="text-xs text-studio-subtext mt-1 line-clamp-1">{chunk.web.uri}</p>
                                </div>
                            </a>
                        );
                    })}
                </div>
            )}
        </div>
      )}
    </div>
  );
};

export default Search;