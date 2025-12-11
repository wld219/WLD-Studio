import React from 'react';
import { Cpu, Users, BarChart3, Globe, Target, Sparkles, Rocket, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-10 space-y-20">
        {/* Hero Section */}
        <div className="text-center space-y-8">
            <div className="inline-block p-3 rounded-2xl bg-studio-800 border border-studio-700 mb-4">
                 <Rocket className="text-studio-accent w-8 h-8 mx-auto" />
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-studio-accent via-purple-500 to-studio-highlight pb-2">
                About WLD Studio
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
                The intersection of organic creativity and algorithmic precision. 
            </p>
        </div>

        {/* Creator Section */}
        <div className="bg-studio-800 rounded-3xl p-8 border border-studio-700 flex flex-col md:flex-row items-center gap-8 shadow-xl">
          <div className="relative flex-shrink-0">
            <div className="w-32 h-32 rounded-full bg-studio-700 flex items-center justify-center border-4 border-studio-accent shadow-xl overflow-hidden">
                <span className="text-4xl font-bold text-white">WB</span>
            </div>
            <div className="absolute bottom-0 right-0 bg-blue-500 p-2 rounded-full border-4 border-studio-800">
                <Code2 size={16} className="text-white" />
            </div>
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2">Waleed Bhatti</h2>
            <p className="text-studio-accent font-medium mb-4 uppercase tracking-wider text-sm">Creator & Lead Developer</p>
            <p className="text-studio-subtext leading-relaxed max-w-lg">
                A visionary Computer Science Student at <strong className="text-white">SUNY Old Westbury</strong>. 
                Waleed built WLD Studio to bridge the gap between technical engineering and musical artistry. 
                His passion lies in creating digital spaces where algorithmic fairness meets genuine human expression.
            </p>
          </div>
        </div>

        {/* Purpose & Audience */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                    <Target className="text-studio-highlight" /> Our Purpose
                </h2>
                <p className="text-lg text-studio-subtext leading-relaxed">
                    WLD Studio exists to democratize music critique and discovery. In an era where thousands of tracks are released daily, quality often gets buried. We provide a platform that uses advanced <strong>Algorithmic Mathematics</strong> alongside genuine human connection to surface the best music, regardless of label budget or marketing power.
                </p>
            </div>
             <div className="space-y-6">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                    <Users className="text-studio-accent" /> Target Audience
                </h2>
                <p className="text-lg text-studio-subtext leading-relaxed">
                    We are built for the <strong>Modern Creator</strong> and the <strong>Deep Listener</strong>. Whether you are a bedroom producer looking for unbiased feedback on your mix, or a curator hunting for the next underground sound before it breaks, WLD Studio provides the tools and community you need.
                </p>
            </div>
        </div>

        {/* The Vision */}
        <div className="bg-gradient-to-br from-studio-800 to-studio-900 rounded-3xl p-10 border border-studio-700 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-studio-accent/10 rounded-full blur-3xl"></div>
            
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3 relative z-10">
                <Sparkles className="text-yellow-400" /> The Future of Discovery
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                <div className="space-y-3">
                    <div className="w-12 h-12 bg-studio-700 rounded-xl flex items-center justify-center mb-2">
                         <BarChart3 className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Data-Driven Curation</h3>
                    <p className="text-studio-subtext text-sm">Moving beyond simple popularity contests. We envision a future where music is recommended based on sonic characteristics and verified quality metrics.</p>
                </div>
                 <div className="space-y-3">
                    <div className="w-12 h-12 bg-studio-700 rounded-xl flex items-center justify-center mb-2">
                         <Cpu className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">AI & Human Harmony</h3>
                    <p className="text-studio-subtext text-sm">Artificial Intelligence doesn't replace the listener; it augments them. Our tools help you find what you love faster, so you can spend more time listening.</p>
                </div>
                 <div className="space-y-3">
                    <div className="w-12 h-12 bg-studio-700 rounded-xl flex items-center justify-center mb-2">
                         <Globe className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Global Collaboration</h3>
                    <p className="text-studio-subtext text-sm">A borderless studio where a producer in Tokyo can get instant feedback from a vocalist in London, facilitated by WLD's universal rating language.</p>
                </div>
            </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-8 border-t border-studio-800">
            <p className="text-studio-subtext mb-6">Join us in shaping the next generation of sound.</p>
            <Link to="/profile" className="inline-block bg-white text-studio-900 font-bold px-8 py-3 rounded-full hover:bg-gray-200 transition">
                Create Your Profile
            </Link>
        </div>
    </div>
  );
};

export default About;