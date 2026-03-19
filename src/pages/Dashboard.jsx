import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const initial = user?.email?.[0]?.toUpperCase() || '?';
  const joinDate = user?.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Unknown';

  return (
    <div className="min-h-screen relative">
      {/* BG Orbs */}
      <div className="orb w-[500px] h-[500px] bg-accent/10 top-[-150px] right-[-150px]" />
      <div className="orb w-96 h-96 bg-accent-hot/8 bottom-[-100px] left-[-100px]" />

      {/* Navbar */}
      <header className="border-b border-border/60 backdrop-blur-sm bg-ink/80 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center shadow-glow">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                <path d="M8 2L14 5.5V10.5L8 14L2 10.5V5.5L8 2Z" fill="white" fillOpacity="0.9"/>
                <path d="M8 6L10.5 7.5V10.5L8 12L5.5 10.5V7.5L8 6Z" fill="white"/>
              </svg>
            </div>
            <span className="font-display font-bold text-sm text-light">AuthFlow</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-muted bg-surface border border-border px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-slow" />
              {user?.email}
            </div>
            <button
              onClick={handleLogout}
              className="text-xs font-mono text-muted hover:text-light transition-colors border border-border hover:border-accent/40 px-3 py-1.5 rounded-full"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-5xl mx-auto px-6 py-12 relative z-10">
        {/* Welcome */}
        <div className="animate-fade-up mb-10">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center font-display text-xl font-bold text-white shadow-glow">
              {initial}
            </div>
            <div>
              <p className="text-muted text-xs font-mono">Authenticated as</p>
              <h1 className="font-display text-2xl font-bold text-light">{user?.email}</h1>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 animate-fade-up animate-delay-100">
          {[
            {
              label: 'Auth Status',
              value: 'Active',
              icon: '🔐',
              color: 'text-emerald-400',
              bg: 'bg-emerald-500/10 border-emerald-500/20',
            },
            {
              label: 'Email Verified',
              value: user?.emailVerified ? 'Verified' : 'Unverified',
              icon: '✅',
              color: user?.emailVerified ? 'text-emerald-400' : 'text-yellow-400',
              bg: user?.emailVerified ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-yellow-500/10 border-yellow-500/20',
            },
            {
              label: 'Member Since',
              value: joinDate,
              icon: '📅',
              color: 'text-accent',
              bg: 'bg-accent/10 border-accent/20',
            },
          ].map((stat) => (
            <div key={stat.label} className="auth-card p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-muted uppercase tracking-wider">{stat.label}</span>
                <span className="text-xl">{stat.icon}</span>
              </div>
              <p className={`font-display font-bold text-lg ${stat.color}`}>{stat.value}</p>
              <div className={`mt-2 inline-flex text-xs px-2 py-0.5 rounded-full border font-mono ${stat.bg} ${stat.color}`}>
                Active
              </div>
            </div>
          ))}
        </div>

        {/* User Info Card */}
        <div className="auth-card p-6 animate-fade-up animate-delay-200">
          <h2 className="font-display font-semibold text-light mb-4 flex items-center gap-2">
            <span>🗃</span> Account Details
          </h2>
          <div className="space-y-3">
            {[
              { label: 'UID', value: user?.uid },
              { label: 'Email', value: user?.email },
              { label: 'Provider', value: user?.providerData?.[0]?.providerId || 'password' },
              { label: 'Last Sign In', value: user?.metadata?.lastSignInTime ? new Date(user.metadata.lastSignInTime).toLocaleString() : '—' },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-2.5 border-b border-border/50 last:border-0">
                <span className="text-xs font-mono text-muted w-24 shrink-0 uppercase tracking-wider">{label}</span>
                <span className="text-sm font-mono text-soft break-all">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Firestore hint */}
        <div className="mt-6 border border-dashed border-border rounded-xl p-5 text-center animate-fade-up animate-delay-300">
          <p className="text-xs font-mono text-muted mb-1">🗄 Connect Firestore</p>
          <p className="text-soft text-sm">Your data can now be read/written to Firestore using this authenticated session.</p>
        </div>
      </main>
    </div>
  );
}
