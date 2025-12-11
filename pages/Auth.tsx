import React, { useState } from 'react';
import { Music2, ArrowRight, UserPlus, LogIn, Loader2 } from 'lucide-react';
import { useUser } from '../UserContext';

const Auth: React.FC = () => {
  const { login, register } = useUser();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [handle, setHandle] = useState('');
  const [bio, setBio] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const success = await login(email, password);
        if (!success) {
            setError('Invalid email or password');
        }
      } else {
        if (!email || !password || !username || !handle) {
            setError('Please fill in all required fields');
            setLoading(false);
            return;
        }
        await register({
            email,
            password,
            username,
            handle: handle.startsWith('@') ? handle : `@${handle}`,
            bio: bio || 'New music enthusiast.',
            avatar: `https://ui-avatars.com/api/?name=${username}&background=ff0080&color=fff`
        });
      }
    } catch (err) {
        setError('An unexpected error occurred.');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-studio-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-studio-accent/20 rounded-full blur-[120px]"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-studio-highlight/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="bg-studio-800 w-full max-w-md rounded-3xl border border-studio-700 shadow-2xl relative z-10 overflow-hidden flex flex-col">
         {/* Header */}
         <div className="p-8 text-center border-b border-studio-700 bg-studio-900/50">
            <div className="w-16 h-16 bg-gradient-to-br from-studio-accent to-studio-highlight rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4">
               <Music2 className="text-white" size={32} />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">WLD Studio</h1>
            <p className="text-studio-subtext text-sm">
                {isLogin ? 'Welcome back, Creator.' : 'Join the next generation of music social.'}
            </p>
         </div>

         {/* Form */}
         <div className="p-8 flex-1">
            <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-xl text-sm text-center">
                        {error}
                    </div>
                )}

                <div>
                    <label className="block text-xs font-bold text-studio-subtext uppercase tracking-wider mb-1">Email</label>
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-studio-900 border border-studio-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-studio-accent focus:outline-none transition"
                        placeholder="you@example.com"
                        required
                    />
                </div>

                {!isLogin && (
                    <>
                         <div>
                            <label className="block text-xs font-bold text-studio-subtext uppercase tracking-wider mb-1">Username</label>
                            <input 
                                type="text" 
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-studio-900 border border-studio-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-studio-accent focus:outline-none transition"
                                placeholder="Stage Name"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-studio-subtext uppercase tracking-wider mb-1">Handle</label>
                            <input 
                                type="text" 
                                value={handle}
                                onChange={(e) => setHandle(e.target.value)}
                                className="w-full bg-studio-900 border border-studio-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-studio-accent focus:outline-none transition"
                                placeholder="@handle"
                                required
                            />
                        </div>
                         <div>
                            <label className="block text-xs font-bold text-studio-subtext uppercase tracking-wider mb-1">Short Bio</label>
                            <input 
                                type="text" 
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                className="w-full bg-studio-900 border border-studio-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-studio-accent focus:outline-none transition"
                                placeholder="What's your sound?"
                            />
                        </div>
                    </>
                )}

                <div>
                    <label className="block text-xs font-bold text-studio-subtext uppercase tracking-wider mb-1">Password</label>
                    <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-studio-900 border border-studio-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-studio-accent focus:outline-none transition"
                        placeholder="••••••••"
                        required
                    />
                </div>

                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-white text-studio-900 font-bold py-4 rounded-xl hover:bg-gray-200 transition flex items-center justify-center gap-2 mt-4"
                >
                    {loading ? <Loader2 className="animate-spin" /> : (
                        isLogin ? <>Log In <ArrowRight size={20} /></> : <>Create Account <UserPlus size={20} /></>
                    )}
                </button>
            </form>
         </div>

         {/* Footer */}
         <div className="p-6 bg-studio-900/30 text-center border-t border-studio-700">
            <p className="text-studio-subtext text-sm">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button 
                    onClick={() => { setIsLogin(!isLogin); setError(''); }}
                    className="text-studio-accent font-bold hover:underline"
                >
                    {isLogin ? 'Sign Up' : 'Log In'}
                </button>
            </p>
         </div>
      </div>
    </div>
  );
};

export default Auth;