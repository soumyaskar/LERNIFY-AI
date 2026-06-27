export const coursesByCategory = [
  {
    category: 'Engineering',
    emoji: '⚙️',
    courses: [
      { id: 1, title: 'Data Structures & Algorithms', subject: 'Computer Science', duration: '24h', rating: 4.9, students: '12K', progress: 0, color: '#7c3aed' },
      { id: 2, title: 'Engineering Mathematics', subject: 'Mathematics', duration: '20h', rating: 4.8, students: '9K', progress: 0, color: '#2563eb' },
      { id: 3, title: 'Digital Electronics', subject: 'Electronics', duration: '18h', rating: 4.7, students: '7K', progress: 0, color: '#0891b2' },
      { id: 4, title: 'Thermodynamics', subject: 'Mechanical', duration: '22h', rating: 4.6, students: '5K', progress: 0, color: '#dc2626' },
      { id: 5, title: 'Fluid Mechanics', subject: 'Civil', duration: '16h', rating: 4.5, students: '4K', progress: 0, color: '#059669' },
    ],
  },
  {
    category: 'BioTech',
    emoji: '🧬',
    courses: [
      { id: 6, title: 'Molecular Biology', subject: 'Biology', duration: '20h', rating: 4.8, students: '6K', progress: 0, color: '#7c3aed' },
      { id: 7, title: 'Genetics & Genomics', subject: 'Genetics', duration: '18h', rating: 4.7, students: '5K', progress: 0, color: '#059669' },
      { id: 8, title: 'Biochemistry Basics', subject: 'Chemistry', duration: '16h', rating: 4.6, students: '4K', progress: 0, color: '#dc2626' },
      { id: 9, title: 'Cell Biology', subject: 'Biology', duration: '14h', rating: 4.5, students: '3K', progress: 0, color: '#2563eb' },
      { id: 10, title: 'Microbiology', subject: 'Biology', duration: '18h', rating: 4.7, students: '4K', progress: 0, color: '#0891b2' },
    ],
  },
  {
    category: 'Agriculture',
    emoji: '🌾',
    courses: [
      { id: 11, title: 'Soil Science', subject: 'Agriculture', duration: '14h', rating: 4.6, students: '3K', progress: 0, color: '#059669' },
      { id: 12, title: 'Crop Production', subject: 'Agriculture', duration: '16h', rating: 4.5, students: '2K', progress: 0, color: '#dc2626' },
      { id: 13, title: 'Agricultural Economics', subject: 'Economics', duration: '12h', rating: 4.4, students: '2K', progress: 0, color: '#7c3aed' },
      { id: 14, title: 'Plant Pathology', subject: 'Biology', duration: '14h', rating: 4.6, students: '2K', progress: 0, color: '#0891b2' },
      { id: 15, title: 'Irrigation Systems', subject: 'Engineering', duration: '10h', rating: 4.3, students: '1K', progress: 0, color: '#2563eb' },
    ],
  },
  {
    category: 'Medical',
    emoji: '🏥',
    courses: [
      { id: 16, title: 'Human Anatomy', subject: 'Medicine', duration: '24h', rating: 4.9, students: '8K', progress: 0, color: '#dc2626' },
      { id: 17, title: 'Physiology', subject: 'Medicine', duration: '20h', rating: 4.8, students: '7K', progress: 0, color: '#7c3aed' },
      { id: 18, title: 'Pharmacology Basics', subject: 'Medicine', duration: '18h', rating: 4.7, students: '5K', progress: 0, color: '#059669' },
      { id: 19, title: 'Pathology', subject: 'Medicine', duration: '22h', rating: 4.8, students: '6K', progress: 0, color: '#0891b2' },
      { id: 20, title: 'Medical Biochemistry', subject: 'Medicine', duration: '16h', rating: 4.6, students: '4K', progress: 0, color: '#2563eb' },
    ],
  },
  {
    category: 'Commerce',
    emoji: '📊',
    courses: [
      { id: 21, title: 'Accountancy', subject: 'Commerce', duration: '18h', rating: 4.7, students: '10K', progress: 0, color: '#2563eb' },
      { id: 22, title: 'Business Studies', subject: 'Commerce', duration: '14h', rating: 4.6, students: '8K', progress: 0, color: '#7c3aed' },
      { id: 23, title: 'Economics', subject: 'Commerce', duration: '16h', rating: 4.5, students: '7K', progress: 0, color: '#059669' },
      { id: 24, title: 'Finance & Banking', subject: 'Commerce', duration: '12h', rating: 4.4, students: '5K', progress: 0, color: '#dc2626' },
      { id: 25, title: 'Marketing Management', subject: 'Commerce', duration: '10h', rating: 4.3, students: '4K', progress: 0, color: '#0891b2' },
    ],
  },
]

export const allCourses = coursesByCategory.flatMap(c => c.courses)