import { Laptop, Award, Users, Home, Globe, Clock } from 'lucide-react';

const features = [
  {
    icon: Globe,
    title: 'Flexible Learning',
    description: 'Choose between online and physical classroom learning to fit your lifestyle',
  },
  {
    icon: Users,
    title: 'No MSCE Required',
    description: 'Open to all individuals regardless of their MSCE status',
  },
  {
    icon: Award,
    title: 'Accredited Programs',
    description: 'Recognized certifications from TEVET, ABMA, and ICAM',
  },
  {
    icon: Laptop,
    title: 'Hands-on Training',
    description: 'Practical experience with modern equipment and real-world projects',
  },
  {
    icon: Home,
    title: 'Boarding Available',
    description: 'Comfortable boarding facilities for students who need accommodation',
  },
  {
    icon: Clock,
    title: 'Flexible Schedule',
    description: 'Evening and weekend classes available for working students',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-16 sm:py-20 bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl mb-4">Why Choose Us</h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            We provide quality education with flexibility, practical training, and support for your success
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all hover:scale-105 duration-300"
              >
                <div className="bg-white/20 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl mb-3">{feature.title}</h3>
                <p className="text-white/80 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
