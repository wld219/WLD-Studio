import React, { useState } from 'react';
import { MapPin, Link as LinkIcon, Calendar, CheckCircle, Edit2, Save, X, Plus, Search, UserPlus, Users, User as UserIcon, Trash2, UserMinus } from 'lucide-react';
import { useUser } from '../UserContext';
import { User } from '../types';

const Profile: React.FC = () => {
  const { currentUser, updateProfile, deleteAccount, allUsers, followUser, unfollowUser, calculateScore } = useUser();
  const [activeTab, setActiveTab] = useState<'profile' | 'directory'>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [userSearchQuery, setUserSearchQuery] = useState('');
  
  // Local state for form
  const [formData, setFormData] = useState({
    username: currentUser?.username || '',
    bio: currentUser?.bio || '',
    avatar: currentUser?.avatar || '',
    newGenre: '',
    newArtist: ''
  });

  if (!currentUser) return null;

  const handleSave = () => {
    updateProfile({
      username: formData.username,
      bio: formData.bio,
      avatar: formData.avatar
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
      if(window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
          deleteAccount();
      }
  }

  const handleAddGenre = () => {
    if (formData.newGenre.trim()) {
      updateProfile({
        favoriteGenres: [...(currentUser.favoriteGenres || []), formData.newGenre.trim()]
      });
      setFormData({ ...formData, newGenre: '' });
    }
  };

  const removeGenre = (genre: string) => {
    updateProfile({
        favoriteGenres: currentUser.favoriteGenres.filter(g => g !== genre)
    });
  };

  const handleAddArtist = () => {
    if (formData.newArtist.trim()) {
      updateProfile({
        favoriteArtists: [...(currentUser.favoriteArtists || []), formData.newArtist.trim()]
      });
      setFormData({ ...formData, newArtist: '' });
    }
  };

    const removeArtist = (artist: string) => {
    updateProfile({
        favoriteArtists: currentUser.favoriteArtists.filter(a => a !== artist)
    });
  };

  // Directory Filter
  const filteredUsers = userSearchQuery.trim() === '' 
    ? allUsers 
    : allUsers.filter(u => 
        u.username.toLowerCase().includes(userSearchQuery.toLowerCase()) || 
        u.handle.toLowerCase().includes(userSearchQuery.toLowerCase())
      );
  
  const wldScore = calculateScore(currentUser);

  return (
    <div className="space-y-6 pb-10">
      {/* View Toggle */}
      <div className="flex justify-center mb-4">
        <div className="flex bg-studio-800 p-1.5 rounded-full border border-studio-700 shadow-lg">
            <button 
                onClick={() => setActiveTab('profile')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${activeTab === 'profile' ? 'bg-studio-accent text-white shadow-md' : 'text-studio-subtext hover:text-white'}`}
            >
                <UserIcon size={18} />
                My Profile
            </button>
            <button 
                onClick={() => setActiveTab('directory')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${activeTab === 'directory' ? 'bg-studio-accent text-white shadow-md' : 'text-studio-subtext hover:text-white'}`}
            >
                <Users size={18} />
                Find Creators
            </button>
        </div>
      </div>

      {activeTab === 'profile' ? (
        // ================= MY PROFILE VIEW =================
        <div className="animate-fade-in space-y-8">
            {/* Banner */}
            <div className="h-48 md:h-64 rounded-2xl bg-gradient-to-r from-indigo-900 via-studio-accent to-purple-900 relative overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white/80 border border-white/10">
                    Cover Image
                </div>
            </div>

            {/* Profile Header */}
            <div className="relative px-4 sm:px-8 -mt-20">
                <div className="flex flex-col md:flex-row items-end md:items-end gap-6">
                    <div className="relative group">
                        <img 
                            src={formData.avatar} 
                            alt="Profile" 
                            className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-studio-900 shadow-xl object-cover bg-studio-800"
                        />
                        {isEditing && (
                        <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center cursor-pointer">
                            <span className="text-xs text-white font-bold">Edit</span>
                        </div>
                        )}
                        <div className="absolute bottom-2 right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-studio-900 shadow-sm" title="Online"></div>
                    </div>
                    
                    <div className="flex-1 mb-2">
                        {isEditing ? (
                            <input 
                                type="text"
                                value={formData.username}
                                onChange={(e) => setFormData({...formData, username: e.target.value})}
                                className="bg-studio-800 border border-studio-600 rounded-lg px-3 py-1 text-2xl font-bold text-white w-full md:w-auto focus:ring-2 focus:ring-studio-accent outline-none"
                            />
                        ) : (
                            <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                                {currentUser.username} 
                                {currentUser.isVerified && <CheckCircle className="text-studio-accent fill-studio-accent/20" size={24} />}
                            </h1>
                        )}
                        <p className="text-studio-subtext text-lg">{currentUser.handle}</p>
                    </div>

                    <div className="flex gap-3 mb-4">
                        {isEditing ? (
                            <>
                                <button onClick={handleSave} className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-2 rounded-full transition flex items-center gap-2 shadow-lg shadow-green-900/20">
                                    <Save size={18} /> Save
                                </button>
                                <button onClick={() => setIsEditing(false)} className="bg-gray-600 hover:bg-gray-700 text-white font-bold px-4 py-2 rounded-full transition shadow-lg shadow-gray-900/20">
                                    <X size={18} />
                                </button>
                            </>
                        ) : (
                            <button onClick={() => setIsEditing(true)} className="bg-white text-studio-900 font-bold px-6 py-2 rounded-full hover:bg-gray-200 transition flex items-center gap-2 shadow-lg shadow-white/10">
                                <Edit2 size={16} /> Edit Profile
                            </button>
                        )}
                    </div>
                </div>

                {/* Bio & Stats */}
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="space-y-6">
                        <div className="bg-studio-800/50 p-6 rounded-2xl border border-studio-700 backdrop-blur-sm">
                            <h3 className="text-studio-subtext text-sm uppercase tracking-wider font-bold mb-3 flex items-center gap-2">
                                <UserIcon size={14} /> About
                            </h3>
                            {isEditing ? (
                                <textarea 
                                    value={formData.bio}
                                    onChange={(e) => setFormData({...formData, bio: e.target.value})}
                                    className="w-full bg-studio-900 border border-studio-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-studio-accent outline-none h-32 resize-none"
                                />
                            ) : (
                                <p className="text-gray-200 leading-relaxed">{currentUser.bio}</p>
                            )}
                            
                            <div className="flex flex-wrap gap-4 text-studio-subtext text-sm mt-4 pt-4 border-t border-studio-700">
                                <div className="flex items-center gap-1">
                                    <MapPin size={16} />
                                    <span>Los Angeles, CA</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Calendar size={16} />
                                    <span>Joined March 2024</span>
                                </div>
                            </div>
                            {isEditing && (
                                <div className="mt-4">
                                    <label className="text-xs text-studio-subtext block mb-1">Avatar URL</label>
                                    <input 
                                        type="text"
                                        value={formData.avatar}
                                        onChange={(e) => setFormData({...formData, avatar: e.target.value})}
                                        className="w-full bg-studio-900 border border-studio-600 rounded-lg p-2 text-white text-sm"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-3 gap-4 border-t border-studio-800 pt-4 px-2 text-center">
                            <div className="bg-studio-800/30 rounded-xl p-2">
                                <span className="text-white font-bold text-xl block">{currentUser.followers}</span>
                                <span className="text-studio-subtext text-xs uppercase tracking-wide">Followers</span>
                            </div>
                            <div className="bg-studio-800/30 rounded-xl p-2">
                                <span className="text-white font-bold text-xl block">{currentUser.following}</span>
                                <span className="text-studio-subtext text-xs uppercase tracking-wide">Following</span>
                            </div>
                            <div className="bg-studio-800/30 rounded-xl p-2">
                                <span className="text-white font-bold text-xl block">{wldScore}</span>
                                <span className="text-studio-subtext text-xs uppercase tracking-wide">Score</span>
                            </div>
                        </div>

                        {isEditing && (
                            <button 
                                onClick={handleDelete}
                                className="w-full border border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white py-3 rounded-xl transition font-bold flex items-center justify-center gap-2"
                            >
                                <Trash2 size={16} /> Delete Account
                            </button>
                        )}
                    </div>

                    {/* Profile Content */}
                    <div className="lg:col-span-2 space-y-6">
                        
                        {/* Favorites Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Favorite Genres */}
                            <div className="bg-studio-800 rounded-2xl p-6 border border-studio-700">
                                <h3 className="text-lg font-bold text-white mb-4">Favorite Genres</h3>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {currentUser.favoriteGenres.map((genre) => (
                                        <span key={genre} className="bg-studio-700 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2 group transition hover:bg-studio-600 cursor-default">
                                            {genre}
                                            {isEditing && (
                                                <button onClick={() => removeGenre(genre)} className="text-studio-subtext hover:text-red-400">
                                                    <X size={12} />
                                                </button>
                                            )}
                                        </span>
                                    ))}
                                </div>
                                {isEditing && (
                                    <div className="flex gap-2">
                                        <input 
                                            type="text" 
                                            value={formData.newGenre}
                                            onChange={(e) => setFormData({...formData, newGenre: e.target.value})}
                                            placeholder="Add Genre"
                                            className="bg-studio-900 border border-studio-600 rounded-lg px-3 py-1 text-sm text-white flex-1"
                                        />
                                        <button onClick={handleAddGenre} className="bg-studio-700 hover:bg-studio-600 p-1 rounded-lg text-white transition">
                                            <Plus size={20} />
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Favorite Artists */}
                            <div className="bg-studio-800 rounded-2xl p-6 border border-studio-700">
                                <h3 className="text-lg font-bold text-white mb-4">Top Artists</h3>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {currentUser.favoriteArtists.map((artist) => (
                                        <span key={artist} className="bg-studio-accent/20 text-studio-accent border border-studio-accent/30 px-3 py-1 rounded-full text-sm flex items-center gap-2 group transition hover:bg-studio-accent/30 cursor-default">
                                            {artist}
                                            {isEditing && (
                                                <button onClick={() => removeArtist(artist)} className="text-studio-accent hover:text-white">
                                                    <X size={12} />
                                                </button>
                                            )}
                                        </span>
                                    ))}
                                </div>
                                {isEditing && (
                                    <div className="flex gap-2">
                                        <input 
                                            type="text" 
                                            value={formData.newArtist}
                                            onChange={(e) => setFormData({...formData, newArtist: e.target.value})}
                                            placeholder="Add Artist"
                                            className="bg-studio-900 border border-studio-600 rounded-lg px-3 py-1 text-sm text-white flex-1"
                                        />
                                        <button onClick={handleAddArtist} className="bg-studio-700 hover:bg-studio-600 p-1 rounded-lg text-white transition">
                                            <Plus size={20} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Recent Tracks Mockup */}
                        <div className="bg-studio-800 rounded-2xl p-6 border border-studio-700">
                            <h3 className="text-lg font-bold mb-4 border-b border-studio-700 pb-2">Recent Tracks</h3>
                            <div className="space-y-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex items-center gap-4 hover:bg-studio-900/50 p-2 rounded-lg transition group cursor-pointer border border-transparent hover:border-studio-700">
                                        <div className="w-12 h-12 bg-studio-700 rounded-lg overflow-hidden relative group-hover:shadow-lg transition">
                                            <img src={`https://picsum.photos/seed/track${i}/100`} className="w-full h-full object-cover" alt={`Track ${i}`} />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-white group-hover:text-studio-accent transition">Neon Nights {i}</h4>
                                            <p className="text-xs text-studio-subtext">Uploaded 2 days ago</p>
                                        </div>
                                        <div className="text-studio-accent font-bold text-sm bg-studio-accent/10 px-2 py-1 rounded-md">
                                            8{i}/100
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      ) : (
        // ================= DIRECTORY SEARCH VIEW =================
        <div className="animate-fade-in max-w-5xl mx-auto pt-4">
             <div className="text-center mb-10 space-y-4">
                <h2 className="text-4xl font-extrabold text-white flex items-center justify-center gap-3">
                    <Search className="text-studio-highlight" size={40} /> 
                    Artist Directory
                </h2>
                <p className="text-studio-subtext text-lg max-w-2xl mx-auto">
                    Connect with the WLD community. Find producers, vocalists, and curators to collaborate with.
                </p>
             </div>
            
            <div className="bg-studio-800 rounded-3xl p-8 border border-studio-700 shadow-2xl">
                <div className="relative mb-8">
                    <Search className="absolute left-5 top-4 text-studio-subtext" size={24} />
                    <input 
                        type="text"
                        placeholder="Search for artists by username or handle..."
                        value={userSearchQuery}
                        onChange={(e) => setUserSearchQuery(e.target.value)}
                        className="w-full bg-studio-900 border-2 border-studio-600 rounded-2xl pl-14 pr-6 py-4 text-white placeholder-studio-subtext focus:ring-4 focus:ring-studio-accent/20 focus:border-studio-accent focus:outline-none transition-all text-lg shadow-inner"
                        autoFocus
                    />
                </div>

                {userSearchQuery && filteredUsers.length === 0 && (
                    <div className="text-center py-12 text-studio-subtext bg-studio-900/50 rounded-2xl border border-studio-800 border-dashed">
                        <Users size={48} className="mx-auto mb-4 opacity-50" />
                        <p className="text-lg">No artists found matching "{userSearchQuery}"</p>
                        <p className="text-sm mt-2">Try checking your spelling or searching for a different handle.</p>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredUsers.map(user => {
                        const isFollowing = currentUser.followingIds.includes(user.id);
                        const isMe = currentUser.id === user.id;

                        return (
                        <div key={user.id} className="bg-studio-900/50 p-5 rounded-2xl border border-studio-700 flex flex-col gap-4 hover:border-studio-500 hover:bg-studio-800 transition group hover:shadow-xl hover:-translate-y-1 duration-300">
                            <div className="flex items-start gap-4">
                                <img src={user.avatar} alt={user.username} className="w-14 h-14 rounded-full object-cover border-2 border-studio-700 group-hover:border-studio-accent transition" />
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-white flex items-center gap-1 truncate text-lg">
                                        {user.username}
                                        {user.isVerified && <CheckCircle size={16} className="text-studio-accent flex-shrink-0" />}
                                    </h4>
                                    <p className="text-sm text-studio-subtext truncate">{user.handle}</p>
                                </div>
                            </div>
                            
                            <div className="text-sm text-gray-300 line-clamp-2 h-10">
                                {user.bio}
                            </div>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {user.favoriteGenres.slice(0, 2).map(g => (
                                    <span key={g} className="text-[10px] bg-studio-800 border border-studio-700 px-2 py-1 rounded-md text-studio-subtext uppercase tracking-wide">
                                        {g}
                                    </span>
                                ))}
                                {user.favoriteGenres.length > 2 && (
                                     <span className="text-[10px] bg-studio-800 border border-studio-700 px-2 py-1 rounded-md text-studio-subtext">
                                        +{user.favoriteGenres.length - 2}
                                    </span>
                                )}
                            </div>

                            {!isMe ? (
                                <button 
                                    onClick={() => isFollowing ? unfollowUser(user.id) : followUser(user.id)}
                                    className={`w-full mt-2 py-2 rounded-xl transition font-bold text-sm flex items-center justify-center gap-2 border ${
                                        isFollowing 
                                        ? 'bg-studio-700 text-white border-studio-600 hover:bg-red-500/80 hover:border-red-500' 
                                        : 'bg-studio-accent/10 text-studio-accent border-studio-accent/20 hover:bg-studio-accent hover:text-white'
                                    }`}
                                >
                                    {isFollowing ? <><UserMinus size={16} /> Unfollow</> : <><UserPlus size={16} /> Connect</>}
                                </button>
                            ) : (
                                <button className="w-full mt-2 bg-transparent text-studio-subtext py-2 rounded-xl font-medium text-sm border border-studio-700 cursor-default opacity-50">
                                    You
                                </button>
                            )}
                        </div>
                    )})}
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Profile;