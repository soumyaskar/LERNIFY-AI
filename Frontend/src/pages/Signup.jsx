import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, User, Loader2 } from 'lucide-react'

export default function Signup() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const newErrors = {}
    if (!form.fullName.trim())
      newErrors.fullName = 'Full name is required'
    if (!form.email.trim())
      newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = 'Enter a valid email'
    if (!form.password)
      newErrors.password = 'Password is required'
    else if (form.password.length < 6)
      newErrors.password = 'Password must be at least 6 characters'
    if (!form.confirmPassword)
      newErrors.confirmPassword = 'Please confirm your password'
    else if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setLoading(true)
    // TODO: connect to backend API later
    setTimeout(() => {
      setLoading(false)
      navigate('/dashboard')
    }, 1500)
  }

  const handleGoogle = () => {
    // TODO: connect Google OAuth later
    console.log('Google signup')
  }

  const handleGitHub = () => {
    // TODO: connect GitHub OAuth later
    console.log('GitHub signup')
  }

  const passwordStrength = () => {
    const p = form.password
    if (!p) return null
    if (p.length < 6) return { label: 'Weak', color: '#ef4444', width: '33%' }
    if (p.length < 10) return { label: 'Medium', color: '#f59e0b', width: '66%' }
    return { label: 'Strong', color: '#22c55e', width: '100%' }
  }

  const strength = passwordStrength()

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{
        background: 'linear-gradient(135deg, #0f1b3d 0%, #1a2f6e 50%, #1d4ed8 100%)',
      }}
    >
      {/* Background blobs */}
      <div
        className="absolute top-20 left-1/4 w-72 h-72 rounded-full opacity-10 pointer-events-none"
        style={{ background: '#7c3aed', filter: 'blur(80px)' }}
      />
      <div
        className="absolute bottom-20 right-1/4 w-60 h-60 rounded-full opacity-10 pointer-events-none"
        style={{ background: '#3b82f6', filter: 'blur(80px)' }}
      />

      {/* Card */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8">

        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-9 h-9 bg-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-base">L</span>
          </div>
          <span className="text-gray-900 font-bold text-xl">Learnify AI</span>
        </div>

        {/* Heading */}
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Create your account
          </h1>
          <p className="text-gray-500 text-sm">
            Start learning for free today
          </p>
        </div>

        {/* Role selector */}
        <div className="flex rounded-xl border border-gray-200 p-1 mb-6">
          {[
            { value: 'student', label: '🎓 Student' },
            { value: 'school', label: '🏫 School' },
            { value: 'aspirant', label: '🏆 Exam Aspirant' },
          ].map((r) => (
            <button
              key={r.value}
              type="button"
              onClick={() => setForm({ ...form, role: r.value })}
              className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all
                ${form.role === r.value
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        {/* Social Signup */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <button
            onClick={handleGoogle}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5
                       border border-gray-200 rounded-xl text-gray-700 text-sm
                       font-medium hover:bg-gray-50 transition-all"
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google
          </button>
          <button
            onClick={handleGitHub}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5
                       border border-gray-200 rounded-xl text-gray-700 text-sm
                       font-medium hover:bg-gray-50 transition-all"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            GitHub
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-gray-400 text-xs font-medium">or sign up with email</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                className={`w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm
                            text-gray-900 placeholder-gray-400 transition-all
                            focus:outline-none focus:ring-2 focus:ring-purple-500
                            focus:border-transparent
                            ${errors.fullName ? 'border-red-400' : 'border-gray-200'}`}
              />
            </div>
            {errors.fullName && (
              <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Email address
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm
                            text-gray-900 placeholder-gray-400 transition-all
                            focus:outline-none focus:ring-2 focus:ring-purple-500
                            focus:border-transparent
                            ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Min. 6 characters"
                className={`w-full pl-10 pr-10 py-2.5 border rounded-xl text-sm
                            text-gray-900 placeholder-gray-400 transition-all
                            focus:outline-none focus:ring-2 focus:ring-purple-500
                            focus:border-transparent
                            ${errors.password ? 'border-red-400' : 'border-gray-200'}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2
                           text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {/* Password strength bar */}
            {strength && (
              <div className="mt-2">
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                  <div
                    className="h-1.5 rounded-full transition-all"
                    style={{ width: strength.width, background: strength.color }}
                  />
                </div>
                <p className="text-xs mt-1" style={{ color: strength.color }}>
                  {strength.label} password
                </p>
              </div>
            )}
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Confirm Password
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type={showConfirm ? 'text' : 'password'}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                className={`w-full pl-10 pr-10 py-2.5 border rounded-xl text-sm
                            text-gray-900 placeholder-gray-400 transition-all
                            focus:outline-none focus:ring-2 focus:ring-purple-500
                            focus:border-transparent
                            ${errors.confirmPassword ? 'border-red-400' : 'border-gray-200'}`}
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2
                           text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
            )}
          </div>

          {/* Terms */}
          <p className="text-xs text-gray-400 text-center">
            By signing up you agree to our{' '}
            <Link to="/terms" className="text-purple-600 hover:underline">Terms</Link>
            {' '}and{' '}
            <Link to="/privacy" className="text-purple-600 hover:underline">Privacy Policy</Link>
          </p>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold text-white text-sm
                       transition-all flex items-center justify-center gap-2
                       disabled:opacity-70 disabled:cursor-not-allowed"
            style={{ background: '#7c3aed' }}
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Creating account...
              </>
            ) : (
              'Create Account'
            )}
          </button>

        </form>

        {/* Login link */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-600 hover:text-purple-700 font-semibold">
            Log in
          </Link>
        </p>

      </div>
    </div>
  )
}