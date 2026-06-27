import { Star, Clock, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function CourseCard({ course }) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/course/${course.id}`)}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100
                 hover:shadow-md hover:-translate-y-1 transition-all duration-300
                 cursor-pointer min-w-[220px] sm:min-w-[240px] flex-shrink-0"
    >
      {/* Top color banner */}
      <div
        className="w-full h-24 flex items-center justify-center"
        style={{ background: `${course.color}15` }}
      >
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{ background: course.color }}
        >
          <span className="text-white text-xl font-bold">
            {course.title.charAt(0)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <span
          className="text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{ background: `${course.color}15`, color: course.color }}
        >
          {course.subject}
        </span>

        <h3 className="text-gray-900 font-semibold text-sm leading-tight mt-2 mb-3 line-clamp-2">
          {course.title}
        </h3>

        <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <Users size={11} />
            {course.students}
          </span>
          <span className="flex items-center gap-1 text-yellow-500">
            <Star size={11} fill="#eab308" />
            {course.rating}
          </span>
        </div>

        <button
          className="w-full py-2 rounded-xl text-xs font-semibold text-white transition-all"
          style={{ background: course.color }}
        >
          Start Learning
        </button>
      </div>
    </div>
  )
}