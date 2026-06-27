import { useNavigate } from 'react-router-dom'
import { Play, SkipBack, SkipForward, Pause, Star, Clock, Flame } from 'lucide-react'

export default function Hero({ currentLesson, streakDays }) {
  const navigate = useNavigate()

  const lesson = currentLesson || {
    title: 'Big O Notation - Ch. 3',
    course: 'Data Structures & Algorithms',
    category: 'Engineering',
    progress: 65,
    rating: 4.9,
    duration: '24h total',
  }

  const streak = streakDays || 7
  const bars = [3, 5, 4, 7, 6, 8, 5, 9, 7, 6, 8, 5, 7, 6, 4, 8, 7, 9, 6, 5]

  return (
    <section
      className="relative w-full overflow-auto"
      style={{
        background: 'linear-gradient(135deg, #0f1b3d 0%, #1a2f6e 40%, #1e3a8a 70%, #1d4ed8 100%)',
      }}
    >
      {/* Background blur blobs */}
      <div
        className="absolute top-20 left-1/3 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96
                   rounded-full opacity-10 pointer-events-none"
        style={{ background: '#7c3aed', filter: 'blur(80px)' }}
      />
      <div
        className="absolute bottom-20 right-1/4 w-40 h-40 sm:w-60 sm:h-60 lg:w-80 lg:h-80
                   rounded-full opacity-10 pointer-events-none"
        style={{ background: '#3b82f6', filter: 'blur(80px)' }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full
                      px-4 sm:px-6 lg:px-12
                      pt-12 sm:pt-16 lg:pt-24
                      pb-12 sm:pb-16
                      flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-0">

        {/* LEFT — Text content */}
        <div className="w-full lg:flex-1 lg:max-w-xl text-center lg:text-left">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20
                          rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-6 sm:mb-8 backdrop-blur-sm">
            {/* <span className="text-yellow-300 text-xs sm:text-sm">✦</span> */}
            <span className="text-white text-xs sm:text-sm font-medium">
              AI-Powered Conversational Learning
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-bold leading-tight mb-4 sm:mb-6
                         text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-white">Learn Better</span><br />
            <span className="text-white">Through</span><br />
            <span style={{ color: '#93c5fd' }}>Conversations</span>
          </h1>

          {/* Subtitle */}
          <p className="text-blue-200 leading-relaxed mb-8 sm:mb-10
                        text-sm sm:text-base lg:text-lg
                        max-w-sm sm:max-w-md mx-auto lg:mx-0">
            Curriculum-based learning through AI audio lessons, expert
            videos, smart notes, and adaptive quizzes — built for
            engineering students, school learners, and exam aspirants.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center
                          lg:justify-start gap-3 sm:gap-4">
            <button
              onClick={() => navigate('/signup')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold
                         text-gray-900 bg-white hover:bg-blue-50
                         transition-all text-sm"
            >
              Start Learning Free
            </button>
            <button
              onClick={() => navigate('/demo')}
              className="w-full sm:w-auto flex items-center justify-center gap-2
                         px-6 py-3 rounded-xl font-semibold text-white
                         border border-white/30 hover:bg-white/10
                         transition-all text-sm backdrop-blur-sm"
            >
              <Play size={14} fill="white" />
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center lg:justify-start
                          gap-6 sm:gap-8 lg:gap-10 mt-10 sm:mt-12 lg:mt-14">
            {[
              { value: '50K+', label: 'Students' },
              { value: '1,200+', label: 'Courses' },
              { value: '98%', label: 'Satisfaction' },
            ].map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-6 sm:gap-8">
                <div>
                  <p className="text-white font-bold text-xl sm:text-2xl">{stat.value}</p>
                  <p className="text-blue-300 text-xs sm:text-sm mt-0.5">{stat.label}</p>
                </div>
                {i < 2 && (
                  <div className="w-px h-8 bg-white/20" />
                )}
              </div>
            ))}
          </div>

        </div>

        {/* ============================================
            RIGHT — Floating cards (temporarily hidden)
            Uncomment when ready to make responsive
        ===============================================
        <div className="relative flex-1 flex items-center justify-center
                        w-full max-w-lg min-h-[420px]">

          <div className="float-1 absolute top-0 right-0 w-64 bg-white rounded-2xl overflow-hidden shadow-2xl">
            <div className="w-full h-28 flex items-center justify-center" style={{ background: '#0f172a' }}>
              <div className="text-left px-4 w-full">
                {['import React from', 'const App = () =>', '  return (', '    <div>', '  )', '}'].map((line, i) => (
                  <p key={i} className="text-xs font-mono"
                    style={{ color: i === 0 ? '#7dd3fc' : i === 2 ? '#86efac' : i === 4 ? '#fde68a' : '#e2e8f0' }}>
                    {line}
                  </p>
                ))}
              </div>
            </div>
            <div className="p-4">
              <p className="text-purple-600 text-xs font-semibold mb-1">{lesson.category}</p>
              <p className="text-gray-900 font-bold text-sm leading-tight mb-2">{lesson.course}</p>
              <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
                <span className="flex items-center gap-1"><Clock size={11} />{lesson.duration}</span>
                <span className="flex items-center gap-1 text-yellow-500"><Star size={11} fill="#eab308" />{lesson.rating}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div className="h-1.5 rounded-full" style={{ width: `${lesson.progress}%`, background: '#7c3aed' }} />
              </div>
              <p className="text-purple-600 text-xs mt-1 font-medium">{lesson.progress}% complete</p>
            </div>
          </div>

          <div className="float-2 absolute top-1/3 left-0 flex items-center gap-3 bg-white rounded-2xl px-5 py-3 shadow-2xl">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#fff7ed' }}>
              <Flame size={20} className="text-orange-500" />
            </div>
            <div>
              <p className="text-gray-900 font-bold text-sm">{streak}-Day Streak!</p>
              <p className="text-gray-400 text-xs">Keep it going</p>
            </div>
          </div>

          <div className="float-3 absolute bottom-0 left-8 right-8 rounded-2xl p-4 shadow-2xl"
            style={{ background: '#1e2d5a', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#7c3aed' }}>
                <Play size={14} fill="white" className="text-white" />
              </div>
              <div>
                <p className="text-white text-xs font-semibold">Now Playing</p>
                <p className="text-blue-300 text-xs">{lesson.title}</p>
              </div>
            </div>
            <div className="flex items-end gap-0.5 h-10 mb-3">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 rounded-sm transition-all"
                  style={{ height: `${h * 4}px`, background: i < 10 ? '#7c3aed' : 'rgba(255,255,255,0.2)' }} />
              ))}
            </div>
            <div className="flex items-center justify-between">
              <button className="text-blue-300 hover:text-white transition-colors"><SkipBack size={18} /></button>
              <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: '#7c3aed' }}>
                <Pause size={16} fill="white" className="text-white" />
              </button>
              <button className="text-blue-300 hover:text-white transition-colors"><SkipForward size={18} /></button>
            </div>
          </div>

        </div>
        ============================================ */}

      </div>
    </section>
  )
}