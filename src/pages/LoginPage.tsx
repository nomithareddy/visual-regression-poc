import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Shield, Zap } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { useTheme } from '../hooks/useTheme'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const { theme, toggleTheme } = useTheme()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please fill in all fields.')
      return
    }

    setIsLoading(true)
    try {
      const success = await login(email, password)
      if (success) {
        navigate('/dashboard')
      } else {
        setError('Invalid email or password. Try demo@example.com / Demo@1234')
      }
    } catch {
      setError('An unexpected error occurred.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="login-page">
      {/* Theme Toggle */}
      <button
        className="theme-toggle-float btn btn-ghost"
        onClick={toggleTheme}
        aria-label="Toggle theme"
        data-testid="theme-toggle"
      >
        {theme === 'light' ? '🌙' : '☀️'}
      </button>

      <div className="login-split">
        {/* Left panel - branding */}
        <div className="login-brand-panel">
          <div className="login-brand-content">
            <div className="login-logo">
              <Shield size={32} strokeWidth={1.5} />
              <span>VisualCI</span>
            </div>
            <h1 className="login-brand-title">
              Visual Regression
              <br />
              Testing Platform
            </h1>
            <p className="login-brand-desc">
              Catch visual regressions automatically with AI-powered screenshot comparison.
              Integrate seamlessly with your CI/CD pipeline.
            </p>
            <div className="login-features">
              {[
                { icon: '🔍', text: 'Pixel-perfect diff detection' },
                { icon: '⚡', text: 'Runs in GitHub Actions CI/CD' },
                { icon: '📱', text: 'Mobile, tablet & desktop testing' },
                { icon: '🌗', text: 'Dark & light mode comparison' },
              ].map((f) => (
                <div key={f.text} className="login-feature-item">
                  <span>{f.icon}</span>
                  <span>{f.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right panel - login form */}
        <div className="login-form-panel">
          <div className="login-form-container">
            <div className="login-form-header">
              <h2>Welcome back</h2>
              <p>Sign in to your account to continue</p>
            </div>

            <form
              className="login-form"
              onSubmit={handleSubmit}
              data-testid="login-form"
              noValidate
            >
              {error && (
                <div className="login-error" data-testid="error-message" role="alert">
                  <span>⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  className={`form-input ${error ? 'error' : ''}`}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  data-testid="email-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="password">
                  Password
                </label>
                <div className="input-with-icon">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    className={`form-input ${error ? 'error' : ''}`}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    data-testid="password-input"
                  />
                  <button
                    type="button"
                    className="input-icon-btn"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary login-submit-btn"
                disabled={isLoading}
                data-testid="login-button"
              >
                {isLoading ? (
                  <>
                    <span className="spinner" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <Zap size={16} />
                    Sign in
                  </>
                )}
              </button>
            </form>

            <div className="login-demo-hint">
              <strong>Demo credentials:</strong>
              <code>demo@example.com</code> / <code>Demo@1234</code>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .login-page {
          min-height: 100vh;
          background: var(--color-bg);
          position: relative;
        }
        .theme-toggle-float {
          position: fixed;
          top: var(--space-4);
          right: var(--space-4);
          z-index: 50;
          font-size: 1.25rem;
          width: 44px;
          height: 44px;
          border-radius: var(--radius-full);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
        }
        .login-split {
          display: flex;
          min-height: 100vh;
        }
        .login-brand-panel {
          flex: 1;
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4c1d95 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-16);
        }
        [data-theme='dark'] .login-brand-panel {
          background: linear-gradient(135deg, #0f0a1e 0%, #1e1b4b 40%, #2d1f5e 100%);
        }
        .login-brand-content {
          max-width: 420px;
          color: white;
        }
        .login-logo {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin-bottom: var(--space-10);
          color: white;
        }
        .login-logo svg {
          color: #a5b4fc;
        }
        .login-brand-title {
          font-size: 2.25rem;
          font-weight: 700;
          line-height: 1.2;
          color: white;
          margin-bottom: var(--space-5);
        }
        .login-brand-desc {
          color: #c7d2fe;
          font-size: 1rem;
          line-height: 1.7;
          margin-bottom: var(--space-8);
        }
        .login-features {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }
        .login-feature-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          color: #e0e7ff;
          font-size: 0.9375rem;
        }
        .login-form-panel {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-8);
          background: var(--color-bg);
        }
        .login-form-container {
          width: 100%;
          max-width: 420px;
        }
        .login-form-header {
          margin-bottom: var(--space-8);
        }
        .login-form-header h2 {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--color-text-primary);
          margin-bottom: var(--space-2);
        }
        .login-form-header p {
          color: var(--color-text-secondary);
        }
        .login-form {
          display: flex;
          flex-direction: column;
          gap: var(--space-5);
        }
        .login-error {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          background: var(--color-danger-subtle);
          border: 1px solid var(--color-danger);
          border-radius: var(--radius-md);
          color: var(--color-danger);
          font-size: 0.875rem;
        }
        .input-with-icon {
          position: relative;
        }
        .input-with-icon .form-input {
          padding-right: 44px;
        }
        .input-icon-btn {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: var(--color-text-muted);
          padding: var(--space-1);
          display: flex;
          align-items: center;
        }
        .input-icon-btn:hover {
          color: var(--color-text-secondary);
        }
        .login-submit-btn {
          width: 100%;
          padding: var(--space-4);
          font-size: 1rem;
        }
        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .login-demo-hint {
          margin-top: var(--space-6);
          padding: var(--space-4);
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-md);
          font-size: 0.875rem;
          color: var(--color-text-secondary);
          text-align: center;
        }
        .login-demo-hint code {
          font-size: 0.8125rem;
          background: var(--color-bg-hover);
        }
        .login-demo-hint strong {
          display: block;
          margin-bottom: var(--space-2);
          color: var(--color-text-primary);
        }

        @media (max-width: 768px) {
          .login-brand-panel { display: none; }
          .login-form-panel { padding: var(--space-6); }
        }
      `}</style>
    </div>
  )
}
