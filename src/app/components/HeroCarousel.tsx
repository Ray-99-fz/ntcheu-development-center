import Slider from 'react-slick';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1744809482817-9a9d4fc280af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwc3R1ZGVudHMlMjBjbGFzc3Jvb20lMjBlZHVjYXRpb258ZW58MXx8fHwxNzc1NTczOTcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Empowering Youth with Marketable Skills',
    subtitle: 'Learn. Grow. Make Impact.',
  },
  {
    image: 'https://images.unsplash.com/photo-1671472013800-face4b78b0e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2NhdGlvbmFsJTIwdHJhaW5pbmclMjBBZnJpY2ElMjBjb25zdHJ1Y3Rpb258ZW58MXx8fHwxNzc1NTczOTcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Professional Vocational Training',
    subtitle: 'Build Your Future with Practical Skills',
  },
  {
    image: 'https://images.unsplash.com/photo-1771412192398-d1b5f6979e89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIweW91dGglMjBsZWFybmluZyUyMGNvbXB1dGVyfGVufDF8fHx8MTc3NTU3Mzk3MHww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Modern Technology Education',
    subtitle: 'Develop Skills for the Digital Age',
  },
];

function NextArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full transition-all shadow-lg"
      aria-label="Next slide"
    >
      <ChevronRight className="h-6 w-6 text-[#1E3A8A]" />
    </button>
  );
}

function PrevArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full transition-all shadow-lg"
      aria-label="Previous slide"
    >
      <ChevronLeft className="h-6 w-6 text-[#1E3A8A]" />
    </button>
  );
}

export function HeroCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    appendDots: (dots: any) => (
      <div className="bottom-8">
        <ul className="flex justify-center gap-2"> {dots} </ul>
      </div>
    ),
    customPaging: () => (
      <button className="w-3 h-3 rounded-full bg-white/50 hover:bg-white transition-all" />
    ),
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="home" className="relative h-[500px] sm:h-[600px] lg:h-[700px]">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="relative h-[500px] sm:h-[600px] lg:h-[700px]">
            <div className="relative h-full">
              <ImageWithFallback
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white px-4 max-w-4xl">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 animate-fade-in">
                    {slide.title}
                  </h1>
                  <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 opacity-90">
                    {slide.subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      onClick={() => scrollToSection('apply')}
                      className="bg-[#F59E0B] text-white px-8 py-3 rounded-lg hover:bg-[#D97706] transition-colors text-lg"
                    >
                      Apply Now
                    </button>
                    <button
                      onClick={() => scrollToSection('programs')}
                      className="bg-white text-[#1E3A8A] px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors text-lg"
                    >
                      View Programs
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
