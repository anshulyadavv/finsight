'use client';
import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import dynamic from 'next/dynamic';
const WatcherRobot = dynamic(() => import('@/components/auth/WatcherRobot'), { ssr: false });
import Logo from '@/components/ui/Logo';
import BackHomeLink from '@/components/layout/BackHomeLink';
import { ArrowRight } from 'lucide-react';

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 8) { 
      setError('Password must be at least 8 characters'); 
      return; 
    }
    setLoading(true); 
    setError('');
    try { 
      await register(name, email, password); 
      router.push('/dashboard'); 
    } catch (err: any) { 
      setError(err.response?.data?.message || 'Registration failed'); 
    } finally { 
      setLoading(false); 
    }
  };

  return (
    <div className="min-h-screen flex selection:bg-indigo-200 selection:text-indigo-950 font-sans bg-white overflow-y-auto">
      {/* Left side: Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 lg:p-12 relative z-10 bg-white shadow-[20px_0_60px_rgba(0,0,0,0.02)]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-sm"
        >
          <div className="mb-6">
            <div className="flex items-center justify-between gap-3 mb-6">
              <Link href="/" className="inline-block group focus:outline-none"><Logo variant="light" /></Link>
              <BackHomeLink />
            </div>
            <h1 className="text-[30px] font-semibold tracking-tight leading-tight text-slate-900 mb-2">Get Started</h1>
            <p className="text-[14px] text-slate-600">Create an account to track transactions, set goals, and keep your finances in view.</p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-rose-50 text-rose-600 rounded-[12px] px-4 py-3 text-[13px] font-bold border border-rose-100 mb-5 flex items-center gap-2.5"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <div className="relative group">
              <label htmlFor="register-name" className="block text-[13px] font-medium text-slate-700 mb-1.5">Full name</label>
              <input 
                id="register-name"
                type="text" value={name} onChange={e => setName(e.target.value)} required 
                placeholder="Your name" 
                className="w-full px-4 py-3.5 rounded-[14px] border border-slate-200 bg-[#F8FAFD] focus:bg-white focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 text-[14px] font-medium outline-none transition-all placeholder:text-slate-400 text-slate-900"
              />
            </div>
            <div className="relative group">
              <label htmlFor="register-email" className="block text-[13px] font-medium text-slate-700 mb-1.5">Email address</label>
              <input 
                id="register-email"
                type="email" value={email} onChange={e => setEmail(e.target.value)} required 
                placeholder="you@example.com" 
                className="w-full px-4 py-3.5 rounded-[14px] border border-slate-200 bg-[#F8FAFD] focus:bg-white focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 text-[14px] font-medium outline-none transition-all placeholder:text-slate-400 text-slate-900"
              />
            </div>
            <div className="relative group">
              <label htmlFor="register-password" className="block text-[13px] font-medium text-slate-700 mb-1.5">Password</label>
              <input 
                id="register-password"
                type="password" value={password} onChange={e => setPassword(e.target.value)} required 
                placeholder="Minimum 8 characters" 
                className="w-full px-4 py-3.5 rounded-[14px] border border-slate-200 bg-[#F8FAFD] focus:bg-white focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 text-[14px] font-medium outline-none transition-all placeholder:text-slate-400 text-slate-900"
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
              />
            </div>

            <button 
              type="submit" disabled={loading}
              style={{ ['--cta-hover-bg' as string]: '#4f46e5' }}
              className="cta-sweep w-full bg-slate-900 text-white rounded-full py-3.5 text-[15px] font-semibold shadow-sm disabled:opacity-70 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? 'Creating account...' : 'Create account'}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="mt-8 text-center text-[14px] text-slate-600">
            Already have an account? <Link href="/login" className="text-slate-900 font-semibold hover:underline underline-offset-4">Sign in</Link>
          </p>
        </motion.div>
      </div>

      {/* Right side: Robot character + Restored Intelligent Underwater Background */}
      <div className="hidden md:flex w-1/2 p-10 bg-white relative overflow-hidden">
        <div className="w-full h-full rounded-[40px] relative flex flex-col items-center justify-center gap-8 shadow-inner overflow-hidden border border-black/5" style={{ backgroundImage: "url('/images/underwater.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
          
          {/* Ambient Overlay for depth and contrast */}
          <div className="absolute inset-0 bg-blue-900/30 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 z-0" />



          {/* 3D Watcher Robot character */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="z-10 relative mt-[-20px]"
          >
            <WatcherRobot isPasswordFocused={passwordFocused} />
          </motion.div>

          {/* Bottom text */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.8, duration: 1 }}
            className="text-center z-10 px-10 relative bg-white/10 backdrop-blur-md pb-6 pt-5 rounded-3xl border border-white/20 shadow-xl"
          >
            <h3 className="text-[22px] font-semibold text-white tracking-tight leading-snug mb-2 drop-shadow-md">
              FinSight Personal Finance
            </h3>
            <p className="text-[14px] text-white/90 leading-relaxed">Organize transactions, track goals, and keep your financial picture in view.</p>
          </motion.div>

        </div>
      </div>

    </div>
  );
}
