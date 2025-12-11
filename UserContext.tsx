import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserReview, Post, Comment } from './types';

const STORAGE_KEY_USERS = 'wld_users';
const STORAGE_KEY_SESSION = 'wld_session';
const STORAGE_KEY_POSTS = 'wld_posts';

// Consistent ID references
const ID_USER_1 = 'u1'; // Current User
const ID_USER_2 = 'u2'; // BassHead
const ID_USER_3 = 'u3'; // Indie
const ID_USER_4 = 'u4'; // Melody
const ID_USER_5 = 'u5'; // Techno

// Seed Users with consistent relationships
const SEED_USERS: User[] = [
    {
        id: ID_USER_1,
        username: 'DigitalDreamer',
        handle: '@dreamer_wld',
        avatar: 'https://picsum.photos/seed/user1/200',
        bio: 'Synthwave producer & WLD Studio enthusiast. Creating sounds from the future, for the present.',
        followers: 2,
        following: 2,
        followingIds: [ID_USER_2, ID_USER_5],
        isVerified: true,
        favoriteGenres: ['Synthwave', 'Cyberpunk', 'Lo-Fi'],
        favoriteArtists: ['Kavinsky', 'Gunship', 'The Midnight'],
        email: 'demo@wld.studio',
        password: 'password'
    },
    {
        id: ID_USER_2,
        username: 'BassHead_Official',
        handle: '@basshead',
        avatar: 'https://picsum.photos/seed/user2/150',
        bio: 'Loud noises.',
        followers: 1,
        following: 1,
        followingIds: [ID_USER_1], // Follows User 1
        isVerified: true,
        favoriteGenres: ['Dubstep', 'Drum & Bass'],
        favoriteArtists: ['Skrillex', 'Noisia'],
    },
    {
        id: ID_USER_3,
        username: 'IndieDiscovery',
        handle: '@indiefind',
        avatar: 'https://picsum.photos/seed/user3/150',
        bio: 'Finding gems.',
        followers: 0,
        following: 0,
        followingIds: [],
        isVerified: false,
        favoriteGenres: ['Indie Rock', 'Shoegaze'],
        favoriteArtists: ['Slowdive', 'Beach House'],
    },
    {
        id: ID_USER_4,
        username: 'MelodyMaker',
        handle: '@melody_m',
        avatar: 'https://picsum.photos/seed/user4/150',
        bio: 'Pop producer looking for vocalists.',
        followers: 0,
        following: 0,
        followingIds: [],
        isVerified: false,
        favoriteGenres: ['Pop', 'R&B'],
        favoriteArtists: ['Ariana Grande', 'The Weeknd'],
    },
    {
        id: ID_USER_5,
        username: 'TechnoViking',
        handle: '@berlin_techno',
        avatar: 'https://picsum.photos/seed/user5/150',
        bio: 'Underground sounds only.',
        followers: 1,
        following: 0,
        followingIds: [],
        isVerified: true,
        favoriteGenres: ['Techno', 'Minimal'],
        favoriteArtists: ['Richie Hawtin', 'Charlotte de Witte'],
    }
];

const INITIAL_POSTS_SEED: Post[] = [
  {
    id: 'p1',
    user: SEED_USERS[1], // BassHead
    content: 'Just dropped a new track! The new WLD algorithm gave it a 92/100 production score 🤯',
    image: 'https://picsum.photos/seed/studio/800/400',
    likes: 42,
    likedBy: [ID_USER_1],
    isLiked: true,
    comments: [
        {
            id: 'c1',
            userId: ID_USER_5,
            username: 'TechnoViking',
            userAvatar: 'https://picsum.photos/seed/user5/150',
            content: 'This mix is incredibly clean. What limiter did you use?',
            timestamp: Date.now() - 100000
        }
    ],
    timestamp: Date.now() - 3600000,
    type: 'image'
  },
  {
    id: 'p2',
    user: SEED_USERS[2], // IndieDiscovery
    content: 'Found this absolute gem of a track today. The vocals are haunting.',
    likes: 8,
    likedBy: [],
    isLiked: false,
    comments: [],
    timestamp: Date.now() - 7200000,
    type: 'track_share',
    trackTitle: 'Space Song',
    trackArtist: 'Beach House',
    trackCover: 'https://picsum.photos/seed/beachhouse/200/200'
  }
];

interface UserContextType {
  currentUser: User | null;
  allUsers: User[]; 
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (user: Omit<User, 'id' | 'followers' | 'following' | 'isVerified' | 'favoriteGenres' | 'favoriteArtists' | 'followingIds'>) => Promise<void>;
  logout: () => void;
  updateProfile: (updated: Partial<User>) => void;
  deleteAccount: () => void;
  userReviews: UserReview[];
  addUserReview: (review: UserReview) => void;
  posts: Post[];
  createPost: (postData: Omit<Post, 'id' | 'user' | 'likes' | 'likedBy' | 'comments' | 'timestamp' | 'isLiked'>) => void;
  editPost: (postId: string, content: string) => void;
  deletePost: (postId: string) => void;
  likePost: (postId: string) => void;
  commentPost: (postId: string, text: string) => void;
  followUser: (targetUserId: string) => void;
  unfollowUser: (targetUserId: string) => void;
  calculateScore: (user: User) => number;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userReviews, setUserReviews] = useState<UserReview[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);

  // Initialize from LocalStorage
  useEffect(() => {
    const storedUsers = localStorage.getItem(STORAGE_KEY_USERS);
    const storedSession = localStorage.getItem(STORAGE_KEY_SESSION);
    const storedPosts = localStorage.getItem(STORAGE_KEY_POSTS);
    
    let loadedUsers: User[] = [];

    if (storedUsers) {
      loadedUsers = JSON.parse(storedUsers);
    } else {
      loadedUsers = SEED_USERS;
      localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(loadedUsers));
    }
    setUsers(loadedUsers);

    if (storedSession) {
      const activeUser = loadedUsers.find(u => u.id === storedSession);
      if (activeUser) {
        setCurrentUser(activeUser);
      }
    }

    if (storedPosts) {
        setPosts(JSON.parse(storedPosts));
    } else {
        setPosts(INITIAL_POSTS_SEED);
        localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(INITIAL_POSTS_SEED));
    }
  }, []);

  const saveUsers = (newUsers: User[]) => {
      setUsers(newUsers);
      localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(newUsers));
      if (currentUser) {
          const updatedCurrent = newUsers.find(u => u.id === currentUser.id);
          if (updatedCurrent) setCurrentUser(updatedCurrent);
      }
  };

  const savePosts = (newPosts: Post[]) => {
      // Always keep posts sorted by timestamp desc
      const sorted = [...newPosts].sort((a, b) => b.timestamp - a.timestamp);
      setPosts(sorted);
      localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(sorted));
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem(STORAGE_KEY_SESSION, user.id);
      return true;
    }
    return false;
  };

  const register = async (newUser: Omit<User, 'id' | 'followers' | 'following' | 'isVerified' | 'favoriteGenres' | 'favoriteArtists' | 'followingIds'>) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const user: User = {
      ...newUser,
      id: `u${Date.now()}`,
      followers: 0,
      following: 0,
      followingIds: [],
      isVerified: false,
      favoriteGenres: [],
      favoriteArtists: []
    };
    const updatedUsers = [...users, user];
    saveUsers(updatedUsers);
    setCurrentUser(user);
    localStorage.setItem(STORAGE_KEY_SESSION, user.id);
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_KEY_SESSION);
  };

  const updateProfile = (updated: Partial<User>) => {
    if (!currentUser) return;
    const updatedUsers = users.map(u => u.id === currentUser.id ? { ...u, ...updated } : u);
    saveUsers(updatedUsers);
  };

  const deleteAccount = () => {
    if (!currentUser) return;
    const updatedUsers = users.filter(u => u.id !== currentUser.id);
    saveUsers(updatedUsers);
    // Also remove user's posts
    const updatedPosts = posts.filter(p => p.user.id !== currentUser.id);
    savePosts(updatedPosts);
    logout();
  };

  const addUserReview = (review: UserReview) => {
    setUserReviews(prev => [review, ...prev]);
  };

  // --- Social Features ---

  const followUser = (targetUserId: string) => {
      if (!currentUser || currentUser.id === targetUserId) return;
      if (currentUser.followingIds.includes(targetUserId)) return;

      const updatedUsers = users.map(user => {
          if (user.id === currentUser.id) {
              return { 
                  ...user, 
                  following: user.following + 1, 
                  followingIds: [...user.followingIds, targetUserId] 
              };
          }
          if (user.id === targetUserId) {
              return { ...user, followers: user.followers + 1 };
          }
          return user;
      });
      saveUsers(updatedUsers);
  };

  const unfollowUser = (targetUserId: string) => {
      if (!currentUser) return;
      
      const updatedUsers = users.map(user => {
          if (user.id === currentUser.id) {
              return { 
                  ...user, 
                  following: Math.max(0, user.following - 1), 
                  followingIds: user.followingIds.filter(id => id !== targetUserId) 
              };
          }
          if (user.id === targetUserId) {
              return { ...user, followers: Math.max(0, user.followers - 1) };
          }
          return user;
      });
      saveUsers(updatedUsers);
  };

  const createPost = (postData: Omit<Post, 'id' | 'user' | 'likes' | 'likedBy' | 'comments' | 'timestamp' | 'isLiked'>) => {
      if (!currentUser) return;
      const newPost: Post = {
          id: `p${Date.now()}`,
          user: currentUser,
          likes: 0,
          likedBy: [],
          comments: [],
          timestamp: Date.now(),
          ...postData
      };
      savePosts([newPost, ...posts]);
  };

  const editPost = (postId: string, content: string) => {
      const updatedPosts = posts.map(p => p.id === postId ? { ...p, content } : p);
      savePosts(updatedPosts);
  }

  const deletePost = (postId: string) => {
      const updatedPosts = posts.filter(p => p.id !== postId);
      savePosts(updatedPosts);
  }

  const likePost = (postId: string) => {
      if (!currentUser) return;
      
      const updatedPosts = posts.map(post => {
          if (post.id === postId) {
              const isLiked = post.likedBy.includes(currentUser.id);
              return {
                  ...post,
                  likes: isLiked ? post.likes - 1 : post.likes + 1,
                  likedBy: isLiked ? post.likedBy.filter(id => id !== currentUser.id) : [...post.likedBy, currentUser.id]
              };
          }
          return post;
      });
      savePosts(updatedPosts);
  };

  const commentPost = (postId: string, text: string) => {
      if (!currentUser) return;
      const newComment: Comment = {
          id: `c${Date.now()}`,
          userId: currentUser.id,
          username: currentUser.username,
          userAvatar: currentUser.avatar,
          content: text,
          timestamp: Date.now()
      };
      const updatedPosts = posts.map(p => 
          p.id === postId ? { ...p, comments: [...p.comments, newComment] } : p
      );
      savePosts(updatedPosts);
  };

  const calculateScore = (user: User): number => {
      let score = 50; // Base score
      
      // Activity Bonus
      const userPostCount = posts.filter(p => p.user.id === user.id).length;
      score += userPostCount * 5;

      // Social Bonus
      score += Math.min(20, user.followers * 2);

      // Engagement Bonus
      const totalLikes = posts.filter(p => p.user.id === user.id).reduce((acc, curr) => acc + curr.likes, 0);
      score += Math.min(20, totalLikes * 1);
      
      return Math.min(100, Math.floor(score));
  };

  return (
    <UserContext.Provider value={{ 
      currentUser, 
      allUsers: users,
      isAuthenticated: !!currentUser,
      login, 
      register, 
      logout, 
      updateProfile, 
      deleteAccount,
      userReviews, 
      addUserReview,
      posts,
      createPost,
      editPost,
      deletePost,
      likePost,
      commentPost,
      followUser,
      unfollowUser,
      calculateScore
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within a UserProvider');
  return context;
};