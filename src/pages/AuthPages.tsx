import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
} from 'lucide-react';
import {
  CreatorAvatar,
  PlatformBadge,
  TryGCLogo,
} from '../components/PlatformGlyph';
import {
  BRAND,
  fmtCompact,
  fmtNum,
  LA,
  TOP_BY_VIEWS,
} from '../data/trygcData';
import { useApp } from '../context/AppContext';

const AuthShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { navigate } = useApp();
  const featured = TOP_BY_VIEWS[0];

  return (
    <div className="min-h-screen bg-[#FAF9FC] grid grid-cols-1 lg:grid-cols-12">
      {/* Left Brand Showcase */}
      <div className="hidden lg:flex lg:col-span-5 xl:col-span-5 bg-gradient-to-br from-[#381F68] via-[#52358C] to-[#7255B5] text-white p-10 flex-col justify-between relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#E8630C]/25 blur-3xl"
        />
        <TryGCLogo light onClick={() => navigate('/account')} />

        <div className="relative space-y-6 my-8">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight leading-tight">
              Creator campaigns, verified from branch visit to live report.
            </h2>
            <p className="text-sm text-white/80 mt-3 leading-relaxed">
              Manage Riyadh and GCC creators, scan visits in seconds, and share bilingual English
              &amp; Arabic performance reports with your team.
            </p>
          </div>

          {/* Real Creator Card Preview */}
          <div className="bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-3">
              <CreatorAvatar creator={featured} size={48} />
              <div className="min-w-0">
                <div className="text-sm font-extrabold truncate">{featured.name}</div>
                <div className="text-xs text-white/75 truncate">
                  {featured.handle} · Visited Ar Rabi
                </div>
              </div>
              <span className="ml-auto px-2 py-0.5 rounded-md bg-[#E8630C] text-[11px] font-extrabold tabular-nums">
                {fmtCompact(featured.avgv)} views
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {featured.plats.map(([c, n]) => (
                <PlatformBadge key={c} code={c} count={n} size="sm" />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              [String(LA.achieved_influencers), 'Influencers'],
              [fmtCompact(LA.total_followers), 'Followers'],
              [fmtNum(LA.total_media), 'Coverages'],
            ].map(([v, l]) => (
              <div key={l} className="bg-white/10 rounded-xl p-3">
                <div className="text-xl font-extrabold tabular-nums">{v}</div>
                <div className="text-[11px] text-white/75 mt-0.5">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-xs text-white/65">
          TryGC by Grand Community · {BRAND.name} Client Portal
        </div>
      </div>

      {/* Right Form Column */}
      <div className="lg:col-span-7 flex flex-col justify-center items-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8">
            <TryGCLogo onClick={() => navigate('/account')} />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export const LoginPage: React.FC = () => {
  const { loginErrorTrigger, clearLoginErrorTrigger, setAuthed, navigate, toast } = useApp();
  const [user, setUser] = useState('social_pizzeriaa');
  const [pw, setPw] = useState('demo');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (loginErrorTrigger) {
      setPw('wrongpass');
      setError('Incorrect password for @social_pizzeriaa. Try "demo" or click Quick demo fill.');
      clearLoginErrorTrigger();
    }
  }, [loginErrorTrigger, clearLoginErrorTrigger]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user.trim() || pw.trim() !== 'demo') {
      setError('Incorrect username or password. Use password "demo" to sign in.');
      return;
    }
    setError('');
    setAuthed(true);
    toast(`Signed in as ${BRAND.name}.`);
    navigate('/account');
  };

  return (
    <AuthShell>
      <div className="bg-white border border-[#E6E1F0] rounded-2xl p-7 shadow-sm space-y-5">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1D1630]">Sign in to TryGC</h1>
          <p className="text-xs text-[#655E7A] mt-1">
            Access your {BRAND.name} campaigns, creators, and live reports.
          </p>
        </div>

        {error && (
          <div className="rounded-xl bg-[#FDECEC] border border-[#F7CACA] p-3.5 flex items-start gap-2.5 text-xs text-[#C62828]">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#1D1630] mb-1.5">
              Brand username or email
            </label>
            <input
              type="text"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-[#1D1630]">Password</label>
              <button
                type="button"
                onClick={() => navigate('/forgot')}
                className="text-xs font-bold text-[#52358C] hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                className="w-full h-11 pl-3.5 pr-10 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                aria-label="Toggle password visibility"
                className="w-9 h-9 grid place-items-center text-[#655E7A] absolute right-1 top-1 cursor-pointer"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            Sign in
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-3 border-t border-[#EFEBF7] flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={() => {
              setUser('social_pizzeriaa');
              setPw('demo');
              setError('');
            }}
            className="font-bold text-[#E8630C] hover:underline cursor-pointer"
          >
            Quick demo fill
          </button>
          <button
            type="button"
            onClick={() => navigate('/signup')}
            className="font-bold text-[#52358C] hover:underline cursor-pointer"
          >
            Create brand account
          </button>
        </div>
      </div>
    </AuthShell>
  );
};

export const ForgotPage: React.FC = () => {
  const { navigate } = useApp();
  const [email, setEmail] = useState('marketing@socialpizzeria.sa');
  const [sent, setSent] = useState(false);

  return (
    <AuthShell>
      <div className="bg-white border border-[#E6E1F0] rounded-2xl p-7 shadow-sm space-y-5">
        {!sent ? (
          <>
            <div>
              <h1 className="text-2xl font-extrabold text-[#1D1630]">Reset your password</h1>
              <p className="text-xs text-[#655E7A] mt-1">
                Enter your brand email and we will send a secure reset link.
              </p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSent(true);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-bold text-[#1D1630] mb-1.5">Work email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#655E7A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full h-11 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-sm font-bold cursor-pointer"
              >
                Send reset link
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-4 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#E7F7F0] text-[#158057] grid place-items-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-extrabold text-[#1D1630]">Check your inbox</h1>
            <p className="text-xs text-[#655E7A]">
              We sent password reset instructions to <strong>{email}</strong>.
            </p>
          </div>
        )}
        <div className="pt-3 border-t border-[#EFEBF7] text-center">
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="text-xs font-bold text-[#52358C] hover:underline cursor-pointer"
          >
            Back to sign in
          </button>
        </div>
      </div>
    </AuthShell>
  );
};

export const SignupPage: React.FC = () => {
  const { setAuthed, setOnboarded, navigate, toast } = useApp();
  const [brand, setBrand] = useState(BRAND.name);
  const [email, setEmail] = useState('team@socialpizzeria.sa');
  const [pw, setPw] = useState('');

  const strength =
    pw.length === 0 ? 0 : pw.length < 6 ? 1 : /[A-Z]/.test(pw) && /\d/.test(pw) ? 3 : 2;
  const strengthLabel = ['', 'Weak', 'Good', 'Strong'][strength];
  const strengthColor = ['', 'bg-[#C62828]', 'bg-[#E8630C]', 'bg-[#158057]'][strength];

  return (
    <AuthShell>
      <div className="bg-white border border-[#E6E1F0] rounded-2xl p-7 shadow-sm space-y-5">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1D1630]">Create your brand account</h1>
          <p className="text-xs text-[#655E7A] mt-1">
            Launch Riyadh and GCC creator campaigns in minutes.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setAuthed(true);
            setOnboarded(false);
            toast(`Welcome to TryGC, ${brand}!`);
            navigate('/onboarding');
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs font-bold text-[#1D1630] mb-1.5">Brand name</label>
            <input
              type="text"
              required
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1D1630] mb-1.5">Work email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1D1630] mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#655E7A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                placeholder="At least 8 characters"
                className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
              />
            </div>
            {strength > 0 && (
              <div className="mt-2 space-y-1">
                <div className="grid grid-cols-3 gap-1.5">
                  {[1, 2, 3].map((lvl) => (
                    <div
                      key={lvl}
                      className={`h-1.5 rounded-full ${
                        lvl <= strength ? strengthColor : 'bg-[#EFEBF7]'
                      }`}
                    />
                  ))}
                </div>
                <div className="text-[11px] font-semibold text-[#655E7A]">
                  Password strength: <strong className="text-[#1D1630]">{strengthLabel}</strong>
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-[#E8630C] hover:bg-[#C2410C] text-white text-sm font-bold cursor-pointer"
          >
            Continue to 4-step setup
          </button>
        </form>

        <div className="pt-3 border-t border-[#EFEBF7] text-center text-xs text-[#655E7A]">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="font-bold text-[#52358C] hover:underline cursor-pointer"
          >
            Sign in
          </button>
        </div>
      </div>
    </AuthShell>
  );
};
