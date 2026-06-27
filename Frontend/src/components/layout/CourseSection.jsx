import { useState, useRef } from 'react'
import { Search, ChevronLeft, ChevronRight, X, Star, Clock, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { coursesByCategory, allCourses } from '../../data/courses'

export default function CoursesSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  const carouselRef = useRef(null)
  const navigate = useNavigate()

  // just pick first 6 courses from all categories mixed
  const featuredCourses = allCourses.slice(0, 6)

  const handleSearch = (e) => {
    const query = e.target.value
    setSearchQuery(query)
    if (query.trim().length > 0) {
      setIsSearching(true)
      const results = allCourses.filter(course =>
        course.title.toLowerCase().includes(query.toLowerCase()) ||
        course.subject.toLowerCase().includes(query.toLowerCase())
      )
      setSearchResults(results)
    } else {
      setIsSearching(false)
      setSearchResults([])
    }
  }

  const clearSearch = () => {
    setSearchQuery('')
    setIsSearching(false)
    setSearchResults([])
  }

  const scroll = (direction) => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -280 : 280,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section className="w-full bg-gray-50 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block text-purple-600 text-sm font-semibold
                           bg-purple-50 px-4 py-1.5 rounded-full mb-4">
            Explore Courses
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Learn Anything, Anytime
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-md mx-auto">
            Browse our curriculum-based courses built for students across all fields
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-lg mx-auto mb-12">
          <Search
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search courses, subjects..."
            className="w-full pl-11 pr-10 py-3 rounded-2xl border border-gray-200
                       bg-white text-sm text-gray-900 placeholder-gray-400
                       focus:outline-none focus:ring-2 focus:ring-purple-500
                       focus:border-transparent shadow-sm transition-all"
          />
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute right-4 top-1/2 -translate-y-1/2
                         text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={15} />
            </button>
          )}

          {/* Search Dropdown */}
          {isSearching && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white
                            rounded-2xl shadow-xl border border-gray-100
                            z-50 max-h-64 overflow-y-auto">
              {searchResults.length > 0 ? (
                searchResults.map(course => (
                  <div
                    key={course.id}
                    onClick={() => { navigate(`/course/${course.id}`); clearSearch() }}
                    className="flex items-center gap-3 px-4 py-3
                               hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${course.color}20` }}
                    >
                      <span className="text-xs font-bold" style={{ color: course.color }}>
                        {course.title.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{course.title}</p>
                      <p className="text-xs text-gray-400">{course.subject} • {course.duration}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-4 py-6 text-center text-gray-400 text-sm">
                  No courses found for "{searchQuery}"
                </div>
              )}
            </div>
          )}
        </div>

        {/* Carousel Header */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-bold text-gray-900">Featured Courses</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-8 h-8 rounded-full border border-gray-200 bg-white
                         flex items-center justify-center text-gray-500
                         hover:border-purple-400 hover:text-purple-600 transition-all"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-8 h-8 rounded-full border border-gray-200 bg-white
                         flex items-center justify-center text-gray-500
                         hover:border-purple-400 hover:text-purple-600 transition-all"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={carouselRef}
          className="flex gap-5 overflow-x-auto pb-4 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {featuredCourses.map(course => (
            <div
              key={course.id}
              onClick={() => navigate(`/course/${course.id}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100
                         hover:shadow-md hover:-translate-y-1 transition-all duration-300
                         cursor-pointer flex-shrink-0 w-56 sm:w-64"
            >
              {/* Color banner */}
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

                <h4 className="text-gray-900 font-semibold text-sm leading-tight
                               mt-2 mb-3 line-clamp-2">
                  {course.title}
                </h4>

                <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <Clock size={11} /> {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={11} /> {course.students}
                  </span>
                  <span className="flex items-center gap-1 text-yellow-500">
                    <Star size={11} fill="#eab308" /> {course.rating}
                  </span>
                </div>

                <button
                  className="w-full py-2 rounded-xl text-xs font-semibold
                             text-white transition-all hover:opacity-90"
                  style={{ background: course.color }}
                >
                  Start Learning
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}