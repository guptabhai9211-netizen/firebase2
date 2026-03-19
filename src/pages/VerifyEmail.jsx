import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';

export default function VerifyEmail() {
  const { user, resendVerification, logout } = useAuth();
  const navigate = useNavigate();
  const [resent, setResent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(false);

  const handleResend = async () => {
    try {
      setLoading(true);
      await resendVerification();
      setResent(true);
      setTimeout(() => setResent(false), 5000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckVerified = async () => {
    try {
      setChecking(true);
      await user.reload();
      if (user.emailVerified) {
        navigate('/dashboard');
      } else {
        alert('Email not verified yet. Please click the link in your inbox.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setChecking(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <AuthLayout>
      <div className="auth-card p-8 animate-fade-up text-center">
        {/* Icon */}
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="w-20 h-20 rounded-2xl bg-accent/15 border border-accent/25 flex items-center justify-center text-4xl">
            📧
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-yellow-400 border-2 border-card flex items-center justify-center text-xs">
            ⏳
          </div>
        </div>

        <span className="tag mb-4">Email Verification</span>
        <h1 className="font-display text-2xl font-bold text-light mt-3 mb-2">Verify Your Email</h1>
        <p className="text-muted text-sm font-body mb-1">We sent a verification link to</p>
        <p className="text-accent font-mono text-sm mb-6">{user?.email}</p>

        {/* Instructions */}
        <div className="bg-surface border border-border rounded-xl p-4 text-left text-xs font-mono text-soft space-y-2 mb-6">
          <div className="flex items-center gap-2"><span className="text-accent">01</span> Open your email inbox</div>
          <div className="flex items-center gap-2"><span className="text-accent">02</span> Find the email from AuthFlow</div>
          <div className="flex items-center gap-2"><span className="text-accent">03</span> Click "Verify Email" button</div>
          <div className="flex items-center gap-2"><span className="text-accent">04</span> Return here and continue</div>
        </div>

        {/* Resent success */}
        {resent && (
          <div className="mb-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 text-emerald-400 text-sm animate-fade-in">
            ✅ Verification email resent!
          </div>
        )}

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={handleCheckVerified}
            className="btn-primary"
            disabled={checking}
          >
            {checking ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Checking…
              </span>
            ) : "I've Verified — Continue →"}
          </button>

          <button
            onClick={handleResend}
            className="btn-ghost"
            disabled={loading}
          >
            {loading ? 'Sending…' : 'Resend Verification Email'}
          </button>
        </div>

        <button
          onClick={handleLogout}
          className="mt-6 text-xs text-muted hover:text-soft transition-colors font-mono"
        >
          ← Sign in with a different account
        </button>
      </div>
    </AuthLayout>
  );
}
