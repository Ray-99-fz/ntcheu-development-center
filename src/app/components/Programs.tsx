import { Wrench, BookOpen, Laptop } from 'lucide-react';

const programCategories = [
  {
    icon: Wrench,
    title: 'Vocational Courses',
    description: 'Practical skills training for immediate employment',
    courses: [
      'Tailoring',
      'Construction',
      'Carpentry & Joinery',
      'Plumbing',
      'Electrical Installation',
      'Metalwork',
    ],
    color: '#1E3A8A',
  },
  {
    icon: BookOpen,
    title: 'ABMA Programs',
    description: 'Accredited business and management education',
    courses: [
      'Diploma in Business Management',
      'Diploma in Marketing',
      'Diploma in Human Resource Management',
      'Diploma in Accounting & Finance',
    ],
    color: '#10B981',
  },
  {
    icon: Laptop,
    title: 'ICAM Programs',
    description: 'Information and communication technology training',
    courses: [
      'Certificate in ICT',
      'Diploma in Computer Science',
      'Web Development',
      'Digital Marketing',
      'Graphic Design',
    ],
    color: '#F59E0B',
  },
];

export function Programs() {
  return (
    <section id="programs" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl mb-4 text-[#1E3A8A]">Our Programs</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Choose from our wide range of vocational and professional training programs designed to
            equip you with marketable skills
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div
                  className="w-14 h-14 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <Icon className="h-7 w-7" style={{ color: category.color }} />
                </div>
                <h3 className="text-xl mb-2 text-[#1E3A8A]">{category.title}</h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <ul className="space-y-2">
                  {category.courses.map((course, courseIndex) => (
                    <li key={courseIndex} className="flex items-center gap-2 text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
