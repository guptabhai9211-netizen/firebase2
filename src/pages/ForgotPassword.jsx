import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      await resetPassword(email);
      setSent(true);
    } catch (err) {
      const map = {
        'auth/user-not-found': 'No account found with this email.',
        'auth/invalid-email': 'Please enter a valid email address.',
      };
      setError(map[err.code] || 'Failed to send reset email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="auth-card p-8 animate-fade-up">
        {!sent ? (
          <>
            <div className="mb-8">
              <span className="tag mb-3">Password Reset</span>
              <h1 className="font-display text-2xl font-bold text-light mt-3">Forgot Password?</h1>
              <p className="text-muted text-sm mt-1 font-body">
                No worries — we'll send a reset link to your inbox.
              </p>
            </div>

            {error && (
              <div className="mb-5 flex items-start gap-2.5 bg-red-500/10 border border-red-500/20 rounded-xl p-3 text-red-400 text-sm animate-fade-in">
                <span>⚠</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Email Address</label>
                <input
                  className="input-field"
                  type="email"
                  placeholder="alex@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn-primary mt-2" disabled={loading}>
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending…
                  </span>
                ) : 'Send Reset Link →'}
              </button>
            </form>
          </>
        ) : (
          /* Success state */
          <div className="text-center animate-fade-up">
            <div className="w-16 h-16 rounded-2xl bg-accent/15 border border-accent/25 flex items-center justify-center mx-auto mb-5 text-3xl">
              📬
            </div>
            <h2 className="font-display text-xl font-bold text-light mb-2">Check Your Inbox</h2>
            <p className="text-muted text-sm font-body mb-1">
              We've sent a password reset link to
            </p>
            <p className="text-accent font-mono text-sm mb-6">{email}</p>
            <div className="bg-surface border border-border rounded-xl p-4 text-left text-xs font-mono text-muted space-y-1 mb-6">
              <p>✅ Check your spam/junk folder</p>
              <p>✅ Link expires in 1 hour</p>
              <p>✅ Can only be used once</p>
            </div>
            <button
              onClick={() => { setSent(false); setEmail(''); }}
              className="btn-ghost text-sm"
            >
              ← Try a different email
            </button>
          </div>
        )}

        <p className="text-center mt-6 text-muted text-sm">
          Remembered it?{' '}
          <Link to="/login" className="link">Back to Sign In</Link>
        </p>
      </div>
    </AuthLayout>
  );
}
