import React, { useState, useEffect, useRef } from 'react';
import { Heart, MessageCircle, Share2, Play, Music, MoreHorizontal, Plus, X, Edit2, Save, Disc, Send, Trash2 } from 'lucide-react';
import { Post } from '../types';
import { useUser } from '../UserContext';

const Home: React.FC = () => {
  const { currentUser, posts, createPost, editPost, deletePost, likePost, commentPost } = useUser();
  
  // Create Post Modal State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [postType, setPostType] = useState<'text' | 'track_share'>('text');
  const [newPostContent, setNewPostContent] = useState('');
  
  // Track Share State
  const [trackArtist, setTrackArtist] = useState('');
  const [trackTitle, setTrackTitle] = useState('');

  // Edit Post State
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');

  // Comment State
  const [activeCommentSectionId, setActiveCommentSectionId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState('');

  // Close menus when clicking outside
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handlePost = () => {
    if (!newPostContent.trim() && postType === 'text') return;
    if (postType === 'track_share' && (!trackArtist.trim() || !trackTitle.trim())) return;
    
    createPost({
      content: newPostContent,
      type: postType,
      ...(postType === 'track_share' && {
          trackArtist: trackArtist,
          trackTitle: trackTitle,
          trackCover: `https://picsum.photos/seed/${trackArtist+trackTitle}/300/300` // Mock cover generation
      })
    });

    // Reset Form
    setNewPostContent('');
    setTrackArtist('');
    setTrackTitle('');
    setPostType('text');
    setIsCreateModalOpen(false);
  };

  const startEditing = (post: Post) => {
    setEditingPostId(post.id);
    setEditContent(post.content);
    setActiveMenuId(null);
  };

  const handleDelete = (postId: string) => {
      if(window.confirm("Are you sure you want to delete this post?")) {
          deletePost(postId);
          setActiveMenuId(null);
      }
  }

  const handleSaveEdit = () => {
    if (!editingPostId || !editContent.trim()) return;
    editPost(editingPostId, editContent);
    setEditingPostId(null);
    setEditContent('');
  };

  const cancelEdit = () => {
    setEditingPostId(null);
    setEditContent('');
  };

  const toggleCommentSection = (postId: string) => {
      if (activeCommentSectionId === postId) {
          setActiveCommentSectionId(null);
      } else {
          setActiveCommentSectionId(postId);
      }
      setNewCommentText('');
  };

  const submitComment = (postId: string) => {
      if (!newCommentText.trim()) return;
      commentPost(postId, newCommentText);
      setNewCommentText('');
  };

  // Helper to check if current user liked a post
  const isLikedByMe = (post: Post) => {
      return post.likedBy?.includes(currentUser?.id || '');
  }

  return (
    <div className="relative pb-20">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
           <h1 className="text-3xl font-bold text-white">Your Feed</h1>
           <p className="text-studio-subtext">See what's happening in the studio.</p>
        </div>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-gradient-to-r from-studio-accent to-pink-600 text-white px-6 py-3 rounded-full font-bold shadow-lg shadow-studio-accent/25 hover:scale-105 transition flex items-center gap-2"
        >
          <Plus size={20} /> Create Post
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Feed Column */}
        <div className="lg:col-span-2 space-y-6">
          {posts.length === 0 && (
              <div className="bg-studio-800 rounded-2xl p-8 border border-studio-700 text-center">
                  <p className="text-studio-subtext">No posts yet. Be the first to share something!</p>
              </div>
          )}
          {posts.map(post => {
            const liked = isLikedByMe(post);
            const isMyPost = post.user.id === currentUser?.id;
            return (
            <div key={post.id} className="bg-studio-800 rounded-2xl border border-studio-700 overflow-visible transition duration-300 relative group animate-fade-in">
              <div className="p-4 flex gap-3">
                <img src={post.user.avatar} alt={post.user.username} className="w-10 h-10 rounded-full object-cover border border-studio-700" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start relative">
                    <div>
                      <h3 className="font-bold text-white flex items-center gap-1">
                        {post.user.username} 
                        {post.user.isVerified && <span className="text-studio-accent text-xs">●</span>}
                      </h3>
                      <p className="text-studio-subtext text-sm">{post.user.handle} · {new Date(post.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                    </div>
                    
                    {/* More Menu */}
                    <div className="relative">
                      <button 
                        onClick={() => setActiveMenuId(activeMenuId === post.id ? null : post.id)}
                        className="text-studio-subtext hover:text-white p-1 rounded-full hover:bg-white/5 transition"
                      >
                        <MoreHorizontal size={20} />
                      </button>
                      
                      {activeMenuId === post.id && (
                        <div ref={menuRef} className="absolute right-0 top-full mt-2 w-48 bg-studio-900 border border-studio-700 rounded-xl shadow-xl z-20 overflow-hidden animate-fade-in">
                           {isMyPost ? (
                             <>
                                <button 
                                    onClick={() => startEditing(post)}
                                    className="w-full text-left px-4 py-3 text-sm text-white hover:bg-studio-800 flex items-center gap-2"
                                >
                                <Edit2 size={16} /> Edit Post
                                </button>
                                <button 
                                    onClick={() => handleDelete(post.id)}
                                    className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-studio-800 flex items-center gap-2"
                                >
                                <Trash2 size={16} /> Delete Post
                                </button>
                             </>
                           ) : (
                             <button className="w-full text-left px-4 py-3 text-sm text-studio-subtext hover:bg-studio-800 cursor-not-allowed">
                               Report Post
                             </button>
                           )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="mt-3">
                    {editingPostId === post.id ? (
                      <div className="bg-studio-900/50 p-3 rounded-xl border border-studio-600 shadow-inner">
                        <textarea 
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                          className="w-full bg-transparent text-white resize-none focus:outline-none h-auto min-h-[80px] text-base"
                          placeholder="Edit your post..."
                        />
                        <div className="flex justify-end gap-3 mt-2">
                          <button onClick={cancelEdit} className="text-sm text-studio-subtext hover:text-white px-3 py-1 font-medium">Cancel</button>
                          <button onClick={handleSaveEdit} className="text-sm bg-studio-accent text-white px-4 py-1.5 rounded-full flex items-center gap-1 font-medium hover:bg-pink-600 transition">
                            <Save size={14} /> Save Changes
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">{post.content}</p>
                    )}
                  </div>
                  
                  {/* Track Share Card */}
                  {post.type === 'track_share' && (
                      <div className="mt-4 bg-studio-900 rounded-xl p-3 flex items-center gap-4 border border-studio-700 hover:border-studio-accent/50 transition cursor-pointer group/track">
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                              <img src={post.trackCover} alt="Cover" className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/track:opacity-100 transition">
                                  <Play size={24} className="fill-white text-white" />
                              </div>
                          </div>
                          <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-white truncate">{post.trackTitle}</h4>
                              <p className="text-studio-subtext text-sm truncate">{post.trackArtist}</p>
                          </div>
                          <div className="pr-2">
                              <Music size={20} className="text-studio-accent" />
                          </div>
                      </div>
                  )}
                </div>
              </div>
              
              {post.image && post.type === 'image' && (
                <div className="w-full h-80 bg-studio-900 mt-2">
                  <img src={post.image} alt="Post content" className="w-full h-full object-cover" />
                </div>
              )}

              {/* Action Bar */}
              <div className="p-4 border-t border-studio-700 flex justify-between items-center text-studio-subtext">
                <button 
                    onClick={() => likePost(post.id)}
                    className={`flex items-center gap-2 hover:text-studio-accent transition group ${liked ? 'text-studio-accent' : ''}`}
                >
                  <Heart size={20} className={`group-hover:scale-110 transition-transform ${liked ? 'fill-current' : ''}`} />
                  <span>{post.likes}</span>
                </button>
                <button 
                    onClick={() => toggleCommentSection(post.id)}
                    className={`flex items-center gap-2 hover:text-white transition ${activeCommentSectionId === post.id ? 'text-white' : ''}`}
                >
                  <MessageCircle size={20} />
                  <span>{post.comments.length}</span>
                </button>
                <button className="flex items-center gap-2 hover:text-green-400 transition">
                  <Share2 size={20} />
                </button>
              </div>

              {/* Comment Section */}
              {activeCommentSectionId === post.id && (
                  <div className="bg-studio-900/50 p-4 border-t border-studio-700 animate-fade-in">
                      <div className="space-y-4 mb-4 max-h-60 overflow-y-auto custom-scrollbar">
                          {post.comments.length === 0 ? (
                              <p className="text-center text-sm text-studio-subtext py-2">No comments yet.</p>
                          ) : (
                              post.comments.map(comment => (
                                  <div key={comment.id} className="flex gap-3">
                                      <img src={comment.userAvatar} alt="av" className="w-8 h-8 rounded-full" />
                                      <div className="flex-1 bg-studio-800 rounded-xl p-3 rounded-tl-none">
                                          <div className="flex justify-between items-baseline mb-1">
                                              <span className="font-bold text-white text-sm">{comment.username}</span>
                                              <span className="text-[10px] text-studio-subtext">{new Date(comment.timestamp).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</span>
                                          </div>
                                          <p className="text-sm text-gray-300">{comment.content}</p>
                                      </div>
                                  </div>
                              ))
                          )}
                      </div>
                      
                      <div className="flex gap-2">
                          <img src={currentUser?.avatar} className="w-8 h-8 rounded-full" alt="me" />
                          <div className="flex-1 relative">
                              <input 
                                  type="text" 
                                  value={newCommentText}
                                  onChange={(e) => setNewCommentText(e.target.value)}
                                  onKeyDown={(e) => e.key === 'Enter' && submitComment(post.id)}
                                  placeholder="Write a comment..."
                                  className="w-full bg-studio-800 border border-studio-700 rounded-full pl-4 pr-10 py-2 text-sm text-white focus:ring-1 focus:ring-studio-accent focus:outline-none"
                              />
                              <button 
                                onClick={() => submitComment(post.id)}
                                disabled={!newCommentText.trim()}
                                className="absolute right-1 top-1 p-1 bg-studio-accent text-white rounded-full hover:bg-pink-600 disabled:opacity-50 disabled:bg-gray-600 transition"
                              >
                                  <Send size={14} />
                              </button>
                          </div>
                      </div>
                  </div>
              )}
            </div>
          )})}
        </div>

        {/* Sidebar: Trending & Active Users */}
        <div className="hidden lg:block space-y-6">
          <div className="bg-studio-800 rounded-2xl p-6 border border-studio-700 sticky top-24">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-6 bg-studio-accent rounded-full"></span>
              Trending on WLD
            </h3>
            <ul className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <li key={i} className="flex items-center gap-4 group cursor-pointer hover:bg-white/5 p-2 rounded-lg transition">
                  <div className="text-studio-subtext font-bold text-lg w-4 text-center">{i}</div>
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                      <img src={`https://picsum.photos/seed/track${i}/100`} alt="Track" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition">
                          <Play size={16} className="fill-white text-white" />
                      </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white group-hover:text-studio-accent transition">Midnight City {i}</h4>
                    <p className="text-xs text-studio-subtext">Electro · 124 BPM</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-studio-highlight to-studio-900 rounded-2xl p-6 border border-studio-700">
             <h3 className="text-lg font-bold mb-2">WLD Pro</h3>
             <p className="text-sm text-gray-300 mb-4">Get deeper algorithmic insights into your music.</p>
             <button className="w-full bg-white text-studio-900 font-bold py-2 rounded-full hover:bg-gray-200 transition">Upgrade</button>
          </div>
        </div>
      </div>

      {/* Create Post Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-studio-800 w-full max-w-lg rounded-2xl border border-studio-700 shadow-2xl overflow-hidden transform transition-all scale-100">
            <div className="p-4 border-b border-studio-700 flex justify-between items-center">
              <h2 className="text-lg font-bold text-white">Create New Post</h2>
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="text-studio-subtext hover:text-white p-1"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6">
              {/* Post Type Selector */}
              <div className="flex gap-2 mb-4 bg-studio-900 p-1 rounded-lg">
                  <button 
                    onClick={() => setPostType('text')}
                    className={`flex-1 py-2 rounded-md text-sm font-medium transition ${postType === 'text' ? 'bg-studio-700 text-white shadow' : 'text-studio-subtext hover:text-white'}`}
                  >
                      Text / Image
                  </button>
                  <button 
                    onClick={() => setPostType('track_share')}
                    className={`flex-1 py-2 rounded-md text-sm font-medium transition ${postType === 'track_share' ? 'bg-studio-accent text-white shadow' : 'text-studio-subtext hover:text-white'}`}
                  >
                      Share Track
                  </button>
              </div>

              <div className="flex gap-4">
                <img src={currentUser?.avatar} alt="User" className="w-12 h-12 rounded-full border-2 border-studio-accent flex-shrink-0" />
                <div className="flex-1 space-y-3">
                  <textarea
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    placeholder={postType === 'track_share' ? "Say something about this track..." : "Share your latest drop or music thought..."}
                    className="w-full bg-studio-900/50 border border-studio-700 rounded-xl p-3 text-white placeholder-studio-subtext focus:outline-none focus:ring-2 focus:ring-studio-accent resize-none h-24"
                    autoFocus
                  />
                  
                  {postType === 'track_share' && (
                      <div className="bg-studio-900/50 p-3 rounded-xl border border-studio-700 space-y-3 animate-fade-in">
                          <div className="flex items-center gap-2 text-studio-accent text-sm font-bold">
                              <Disc size={16} />
                              Track Details
                          </div>
                          <input 
                              type="text" 
                              placeholder="Song Title"
                              value={trackTitle}
                              onChange={(e) => setTrackTitle(e.target.value)}
                              className="w-full bg-studio-800 border border-studio-600 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-studio-accent"
                          />
                           <input 
                              type="text" 
                              placeholder="Artist Name"
                              value={trackArtist}
                              onChange={(e) => setTrackArtist(e.target.value)}
                              className="w-full bg-studio-800 border border-studio-600 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-studio-accent"
                          />
                      </div>
                  )}
                </div>
              </div>
              
              <div className="flex justify-between items-center mt-6">
                <div className="flex gap-2 text-studio-accent">
                   <button className="p-2 hover:bg-studio-accent/10 rounded-full transition" disabled={postType === 'track_share'}><Music size={20} /></button>
                   <button className="p-2 hover:bg-studio-accent/10 rounded-full transition"><Share2 size={20} /></button>
                </div>
                <button 
                  onClick={handlePost}
                  disabled={(postType === 'text' && !newPostContent.trim()) || (postType === 'track_share' && (!trackArtist || !trackTitle))}
                  className="bg-studio-accent hover:bg-pink-600 text-white px-8 py-2 rounded-full font-bold transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;