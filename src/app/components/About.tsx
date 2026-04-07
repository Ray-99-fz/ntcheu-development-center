import { CheckCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <section id="about" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl mb-6 text-[#1E3A8A]">
              About Ntcheu Development Centre
            </h2>
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              Ntcheu Development Centre is a skills training institution located at Ntcheu Catholic
              Parish in Ntcheu District, Malawi. We provide vocational and professional training for
              individuals with or without MSCE.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-[#10B981] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-[#1E3A8A] mb-1">Flexible Learning</h3>
                  <p className="text-gray-600">
                    Choose between physical classroom learning or online courses that fit your
                    schedule
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-[#10B981] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-[#1E3A8A] mb-1">Practical Training</h3>
                  <p className="text-gray-600">
                    Hands-on experience with real-world applications and industry tools
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-[#10B981] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-[#1E3A8A] mb-1">Industry-Relevant Skills</h3>
                  <p className="text-gray-600">
                    Learn marketable skills that are in high demand in today's job market
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1761370981247-1dfd749ec96b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwc3R1ZGVudHMlMjBzdHVkeWluZyUyMGdyb3VwfGVufDF8fHx8MTc3NTU2NTE4OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Students studying"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#F59E0B] text-white p-6 rounded-lg shadow-lg max-w-xs">
              <p className="text-sm">
                "Learn. Grow. Make Impact."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
