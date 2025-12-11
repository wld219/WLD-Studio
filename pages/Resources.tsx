import React, { useEffect, useState } from 'react';
import { getRealWorldResources } from '../services/geminiService';
import { ExternalLink, Globe, ShoppingBag, Mic2, Radio } from 'lucide-react';

const STATIC_RESOURCES = [
  {
    category: 'Distribution',
    items: [
        { name: 'DistroKid', url: 'https://distrokid.com', desc: 'Unlimited uploads to Spotify, Apple Music, etc.' },
        { name: 'TuneCore', url: 'https://www.tunecore.com', desc: 'Sell your music worldwide.' },
        { name: 'CDBaby', url: 'https://cdbaby.com', desc: 'Indie music distribution & publishing.' }
    ]
  },
  {
    category: 'Production',
    items: [
        { name: 'Splice', url: 'https://splice.com', desc: 'Royalty-free samples and plugins.' },
        { name: 'Sweetwater', url: 'https://www.sweetwater.com', desc: 'Pro audio gear and instruments.' }
    ]
  }
];

const Resources: React.FC = () => {
  const [aiResources, setAiResources] = useState<any[]>([]);

  useEffect(() => {
    const fetchResources = async () => {
        // Fetch fresh resources on mount to simulate active server usage
        const chunks = await getRealWorldResources();
        if(chunks) setAiResources(chunks);
    };
    fetchResources();
  }, []);

  return (
    <div className="space-y-10 py-6">
        <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Artist Resources</h1>
            <p className="text-studio-subtext">Curated tools and links to help you succeed in the real world.</p>
        </div>

        {/* Dynamic AI Section */}
        {aiResources.length > 0 && (
             <div className="bg-studio-800 rounded-2xl p-6 border border-studio-700">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Globe className="text-studio-accent" />
                    <span>Trending Platforms (AI Curated)</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {aiResources.map((res, idx) => {
                         if (!res.web) return null;
                         return (
                            <a 
                                key={idx} 
                                href={res.web.uri}
                                target="_blank"
                                rel="noreferrer"
                                className="block p-4 bg-studio-900 rounded-xl hover:bg-studio-700 transition border border-studio-800 hover:border-studio-500"
                            >
                                <h3 className="font-bold text-white mb-1 truncate">{res.web.title}</h3>
                                <p className="text-xs text-studio-subtext truncate">{res.web.uri}</p>
                                <div className="mt-3 flex justify-end">
                                    <ExternalLink size={14} className="text-studio-accent" />
                                </div>
                            </a>
                         );
                    })}
                </div>
             </div>
        )}

        {/* Static Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {STATIC_RESOURCES.map((cat) => (
                <div key={cat.category} className="bg-studio-800 rounded-2xl p-6 border border-studio-700">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        {cat.category === 'Distribution' ? <Radio className="text-studio-highlight" /> : <Mic2 className="text-studio-highlight" />}
                        <span>{cat.category}</span>
                    </h2>
                    <ul className="space-y-4">
                        {cat.items.map(item => (
                            <li key={item.name}>
                                <a 
                                    href={item.url} 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="flex items-start gap-4 group"
                                >
                                    <div className="w-10 h-10 rounded-full bg-studio-900 flex items-center justify-center group-hover:bg-studio-highlight transition">
                                        <ExternalLink size={16} className="text-studio-subtext group-hover:text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white group-hover:text-studio-accent transition">{item.name}</h4>
                                        <p className="text-sm text-studio-subtext">{item.desc}</p>
                                    </div>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    </div>
  );
};

export default Resources;