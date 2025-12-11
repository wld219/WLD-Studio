import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface Props {
  data: {
    production: number;
    lyrics: number;
    originality: number;
    vibe: number;
  };
  score: number;
}

const WldScoreChart: React.FC<Props> = ({ data, score }) => {
  const chartData = [
    { subject: 'Production', A: data.production, fullMark: 10 },
    { subject: 'Lyrics', A: data.lyrics, fullMark: 10 },
    { subject: 'Originality', A: data.originality, fullMark: 10 },
    { subject: 'Vibe', A: data.vibe, fullMark: 10 },
  ];

  return (
    <div className="relative bg-studio-800 rounded-2xl p-6 border border-studio-700 shadow-xl overflow-hidden">
        <div className="absolute top-0 right-0 p-4">
            <div className="flex flex-col items-center justify-center w-16 h-16 rounded-full border-4 border-studio-accent bg-studio-900 shadow-[0_0_20px_rgba(255,0,128,0.5)]">
                <span className="text-xl font-bold text-white">{score}</span>
                <span className="text-[8px] uppercase tracking-widest text-studio-subtext">WLD</span>
            </div>
        </div>
        
      <h3 className="text-lg font-semibold text-studio-subtext mb-2 uppercase tracking-widest">Algorithmic Breakdown</h3>
      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
            <PolarGrid stroke="#2a2a35" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a1b2', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
            <Radar
              name="WLD Score"
              dataKey="A"
              stroke="#ff0080"
              strokeWidth={2}
              fill="#ff0080"
              fillOpacity={0.4}
            />
            <Tooltip 
                contentStyle={{ backgroundColor: '#0f0e17', borderColor: '#2a2a35', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 text-xs text-center text-studio-subtext">
        * Based on proprietary audio analysis algorithms simulating extensive listener data.
      </div>
    </div>
  );
};

export default WldScoreChart;