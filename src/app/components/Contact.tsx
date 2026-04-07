import { MapPin, Phone, Mail } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl mb-4 text-[#1E3A8A]">Contact Us</h2>
          <p className="text-gray-600 text-lg">
            Get in touch with us for any inquiries or visit us at our location
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Location */}
          <div className="bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] text-white rounded-xl p-6 text-center shadow-lg">
            <div className="bg-white/20 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="h-7 w-7" />
            </div>
            <h3 className="text-xl mb-3">Location</h3>
            <p className="text-white/90 leading-relaxed">
              Ntcheu Catholic Parish<br />
              Ntcheu District<br />
              Malawi
            </p>
          </div>

          {/* Phone Numbers */}
          <div className="bg-gradient-to-br from-[#10B981] to-[#059669] text-white rounded-xl p-6 text-center shadow-lg">
            <div className="bg-white/20 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="h-7 w-7" />
            </div>
            <h3 className="text-xl mb-3">Call Us</h3>
            <div className="space-y-2 text-white/90">
              <div>
                <p className="text-sm">Boarding:</p>
                <p className="text-lg">0994362303</p>
              </div>
              <div className="border-t border-white/20 pt-2">
                <p className="text-sm">Online Learning:</p>
                <p className="text-lg">0982844814</p>
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-white rounded-xl p-6 text-center shadow-lg">
            <div className="bg-white/20 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="h-7 w-7" />
            </div>
            <h3 className="text-xl mb-3">Office Hours</h3>
            <div className="space-y-1 text-white/90">
              <p>Monday - Friday</p>
              <p className="text-lg">8:00 AM - 5:00 PM</p>
              <p className="text-sm mt-2">Saturday</p>
              <p className="text-lg">9:00 AM - 1:00 PM</p>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-12 max-w-5xl mx-auto">
          <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg h-64 sm:h-80 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <MapPin className="h-12 w-12 mx-auto mb-2" />
              <p>Ntcheu Catholic Parish, Ntcheu, Malawi</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
