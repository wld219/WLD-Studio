import React, { useState } from 'react';
import { generateAlgorithmicReview } from '../services/geminiService';
import { Loader2, Music4, Star, MessageSquare } from 'lucide-react';
import WldScoreChart from '../components/WldScoreChart';
import { Review, User, UserReview } from '../types';
import { useUser } from '../UserContext';

const MOCK_REVIEWER: User = {
    id: 'ai_bot',
    username: 'WLD Algorithm',
    handle: '@wld_core',
    avatar: 'https://ui-avatars.com/api/?name=WLD&background=ff0080&color=fff',
    bio: 'Automated Music Analysis Unit',
    followers: 0,
    following: 0,
    followingIds: [],
    isVerified: true,
    favoriteGenres: [],
    favoriteArtists: []
}

const Reviews: React.FC = () => {
  const { currentUser, userReviews, addUserReview } = useUser();
  const [artist, setArtist] = useState('');
  const [song, setSong] = useState('');
  const [loading, setLoading] = useState(false);
  const [review, setReview] = useState<Review | null>(null);
  
  // User review state
  const [rating, setRating] = useState(0);
  const [userReviewText, setUserReviewText] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Filter reviews for current song
  const currentSongReviews = userReviews.filter(
      r => r.song.toLowerCase() === song.toLowerCase() && r.artist.toLowerCase() === artist.toLowerCase()
  );

  const averageRating = currentSongReviews.length > 0
    ? (currentSongReviews.reduce((acc, r) => acc + r.rating, 0) / currentSongReviews.length).toFixed(1)
    : null;

  const handleGenerateReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artist || !song) return;

    setLoading(true);
    const data = await generateAlgorithmicReview(artist, song);
    
    const newReview: Review = {
        id: `rev-${Date.now()}`,
        title: `Analysis: ${song}`,
        artist: artist,
        coverImage: `https://picsum.photos/seed/${artist+song}/600/600`,
        summary: data.summary,
        fullReview: data.fullReview,
        wldScore: data.wldScore,
        metrics: data.metrics,
        author: MOCK_REVIEWER,
        timestamp: Date.now()
    };
    
    setReview(newReview);
    setLoading(false);
    setShowReviewForm(true); // Allow user to review after searching
  };

  const submitUserReview = () => {
      if (rating === 0 || !userReviewText.trim()) return;
      
      const newReview: UserReview = {
          id: `urev-${Date.now()}`,
          artist: artist,
          song: song,
          rating: rating,
          content: userReviewText,
          userId: currentUser.id,
          username: currentUser.username,
          userAvatar: currentUser.avatar,
          timestamp: Date.now()
      };

      addUserReview(newReview);
      setUserReviewText('');
      setRating(0);
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="bg-gradient-to-r from-studio-800 to-studio-900 rounded-3xl p-8 border border-studio-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4 pointer-events-none">
            <Music4 size={300} />
        </div>
        
        <h1 className="text-3xl font-bold mb-6 z-10 relative">Music Intelligence Center</h1>
        <p className="text-studio-subtext mb-8 max-w-xl z-10 relative">
            Enter any track to generate a WLD Score and see what the community thinks.
        </p>

        <form onSubmit={handleGenerateReview} className="flex flex-col md:flex-row gap-4 z-10 relative">
            <input 
                type="text" 
                placeholder="Artist Name"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                className="flex-1 bg-studio-900/80 border border-studio-600 rounded-xl px-4 py-3 focus:ring-2 focus:ring-studio-accent focus:outline-none text-white"
            />
            <input 
                type="text" 
                placeholder="Song Title"
                value={song}
                onChange={(e) => setSong(e.target.value)}
                className="flex-1 bg-studio-900/80 border border-studio-600 rounded-xl px-4 py-3 focus:ring-2 focus:ring-studio-accent focus:outline-none text-white"
            />
            <button 
                type="submit" 
                disabled={loading}
                className="bg-studio-accent hover:bg-pink-600 text-white font-bold px-8 py-3 rounded-xl transition flex items-center justify-center min-w-[140px]"
            >
                {loading ? <Loader2 className="animate-spin" /> : 'Analyze'}
            </button>
        </form>
      </div>

      {review && (
        <div className="animate-fade-in grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
                <div className="bg-studio-800 p-4 rounded-2xl border border-studio-700 shadow-2xl">
                    <img src={review.coverImage} alt="Cover Art" className="w-full aspect-square object-cover rounded-xl mb-4" />
                    <h2 className="text-2xl font-bold text-white text-center">{review.artist}</h2>
                    <p className="text-center text-studio-accent font-medium text-lg">{song}</p>
                    
                    {/* Community Score Badge */}
                    <div className="mt-6 bg-studio-900 rounded-xl p-4 flex flex-col items-center">
                        <span className="text-studio-subtext text-xs uppercase tracking-widest mb-2">Community Rating</span>
                        <div className="flex items-center gap-2">
                            <span className="text-4xl font-bold text-white">{averageRating || '--'}</span>
                            <Star className="text-yellow-400 fill-yellow-400" size={32} />
                        </div>
                        <span className="text-xs text-studio-subtext mt-1">{currentSongReviews.length} reviews</span>
                    </div>
                </div>
                
                <WldScoreChart data={review.metrics} score={review.wldScore} />
            </div>

            <div className="lg:col-span-2 space-y-6">
                {/* AI Review */}
                <div className="bg-studio-800 rounded-2xl p-8 border border-studio-700">
                    <div className="flex items-center gap-3 mb-6">
                        <img src={review.author.avatar} className="w-10 h-10 rounded-full" alt="bot" />
                        <div>
                            <p className="font-bold text-white">WLD Algorithm</p>
                            <p className="text-xs text-studio-subtext">Automated Analysis • {new Date(review.timestamp).toLocaleDateString()}</p>
                        </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-3">Executive Summary</h3>
                    <p className="text-gray-300 italic mb-8 border-l-4 border-studio-highlight pl-4">
                        "{review.summary}"
                    </p>

                    <h3 className="text-xl font-bold text-white mb-3">Full Studio Report</h3>
                    <div className="prose prose-invert max-w-none text-gray-300 whitespace-pre-line leading-relaxed">
                        {review.fullReview}
                    </div>
                </div>

                {/* User Reviews Section */}
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                        <MessageSquare className="text-studio-accent" /> Community Reviews
                    </h3>
                    
                    {/* Write Review Input */}
                    <div className="bg-studio-800 rounded-2xl p-6 border border-studio-700">
                        <h4 className="font-bold text-white mb-4">Leave your rating</h4>
                        <div className="flex gap-2 mb-4">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    onClick={() => setRating(star)}
                                    className="focus:outline-none transition hover:scale-110"
                                >
                                    <Star 
                                        size={28} 
                                        className={`${star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-studio-600'}`} 
                                    />
                                </button>
                            ))}
                        </div>
                        <textarea
                            value={userReviewText}
                            onChange={(e) => setUserReviewText(e.target.value)}
                            placeholder="Share your thoughts on the production, lyrics, or vibe..."
                            className="w-full bg-studio-900 border border-studio-600 rounded-xl p-3 text-white focus:ring-2 focus:ring-studio-accent outline-none min-h-[100px] mb-3"
                        />
                        <button 
                            onClick={submitUserReview}
                            disabled={!rating || !userReviewText.trim()}
                            className="bg-white text-studio-900 font-bold px-6 py-2 rounded-full hover:bg-gray-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Post Review
                        </button>
                    </div>

                    {/* Review List */}
                    {currentSongReviews.length === 0 ? (
                        <div className="text-center py-8 text-studio-subtext">
                            No community reviews yet. Be the first to rate this track!
                        </div>
                    ) : (
                        currentSongReviews.map(r => (
                            <div key={r.id} className="bg-studio-800 rounded-2xl p-6 border border-studio-700 flex gap-4">
                                <img src={r.userAvatar} alt={r.username} className="w-10 h-10 rounded-full" />
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <span className="font-bold text-white block">{r.username}</span>
                                            <span className="text-xs text-studio-subtext">{new Date(r.timestamp).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star 
                                                    key={i} 
                                                    size={14} 
                                                    className={`${i < r.rating ? 'text-yellow-400 fill-yellow-400' : 'text-studio-700'}`} 
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-gray-300">{r.content}</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Reviews;