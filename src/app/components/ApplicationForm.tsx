import { useState, FormEvent } from 'react';
import axios from 'axios';
import { CheckCircle, AlertCircle, Send } from 'lucide-react';

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  district: string;
  hasMSCE: string;
  category: string;
  course: string;
  learningMode: string;
  boarding: string;
  additionalNotes: string;
}

interface FormErrors {
  [key: string]: string;
}

const programData = {
  'Vocational Courses': [
    'Tailoring',
    'Construction',
    'Carpentry & Joinery',
    'Plumbing',
    'Electrical Installation',
    'Metalwork',
  ],
  'ABMA Programs': [
    'Diploma in Business Management',
    'Diploma in Marketing',
    'Diploma in Human Resource Management',
    'Diploma in Accounting & Finance',
  ],
  'ICAM Programs': [
    'Certificate in ICT',
    'Diploma in Computer Science',
    'Web Development',
    'Digital Marketing',
    'Graphic Design',
  ],
};

export function ApplicationForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    district: '',
    hasMSCE: '',
    category: '',
    course: '',
    learningMode: '',
    boarding: '',
    additionalNotes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      // Reset course when category changes
      ...(name === 'category' && { course: '' }),
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.district.trim()) newErrors.district = 'District is required';
    if (!formData.hasMSCE) newErrors.hasMSCE = 'Please select MSCE status';
    if (!formData.category) newErrors.category = 'Please select a program category';
    if (!formData.course) newErrors.course = 'Please select a course';
    if (!formData.learningMode) newErrors.learningMode = 'Please select learning mode';
    if (!formData.boarding) newErrors.boarding = 'Please select boarding preference';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simulate API call
      await axios.post('/api/applications', formData);
      
      setSubmitStatus('success');
      // Reset form
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        district: '',
        hasMSCE: '',
        category: '',
        course: '',
        learningMode: '',
        boarding: '',
        additionalNotes: '',
      });
      
      // Scroll to top of form to show success message
      document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const availableCourses =
    formData.category && programData[formData.category as keyof typeof programData]
      ? programData[formData.category as keyof typeof programData]
      : [];

  return (
    <section id="apply" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl mb-4 text-[#1E3A8A]">Apply Now</h2>
          <p className="text-gray-600 text-lg">
            Fill out the form below to start your journey with Ntcheu Development Centre
          </p>
        </div>

        {/* Success Message */}
        {submitStatus === 'success' && (
          <div className="bg-[#10B981]/10 border-l-4 border-[#10B981] p-4 rounded-r-lg mb-6 flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-[#10B981] flex-shrink-0" />
            <div>
              <p className="text-[#10B981]">
                Application submitted successfully! We will contact you soon.
              </p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {submitStatus === 'error' && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg mb-6 flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
            <div>
              <p className="text-red-700">
                There was an error submitting your application. Please try again.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
          {/* Personal Information */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-[#1E3A8A] border-b-2 border-[#10B981] pb-2">
              Personal Information
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fullName" className="block text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] ${
                    errors.fullName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your full name"
                />
                {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., 0991234567"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="your.email@example.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="district" className="block text-gray-700 mb-2">
                  District *
                </label>
                <input
                  type="text"
                  id="district"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] ${
                    errors.district ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Your district"
                />
                {errors.district && <p className="text-red-500 text-sm mt-1">{errors.district}</p>}
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-[#1E3A8A] border-b-2 border-[#10B981] pb-2">
              Education
            </h3>
            <div>
              <label htmlFor="hasMSCE" className="block text-gray-700 mb-2">
                Do you have MSCE? *
              </label>
              <select
                id="hasMSCE"
                name="hasMSCE"
                value={formData.hasMSCE}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] ${
                  errors.hasMSCE ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select...</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
              {errors.hasMSCE && <p className="text-red-500 text-sm mt-1">{errors.hasMSCE}</p>}
            </div>
          </div>

          {/* Program Selection */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-[#1E3A8A] border-b-2 border-[#10B981] pb-2">
              Program Selection
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="category" className="block text-gray-700 mb-2">
                  Program Category *
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] ${
                    errors.category ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select a category...</option>
                  <option value="Vocational Courses">Vocational Courses</option>
                  <option value="ABMA Programs">ABMA Programs</option>
                  <option value="ICAM Programs">ICAM Programs</option>
                </select>
                {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
              </div>

              <div>
                <label htmlFor="course" className="block text-gray-700 mb-2">
                  Course *
                </label>
                <select
                  id="course"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  disabled={!formData.category}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] disabled:bg-gray-100 disabled:cursor-not-allowed ${
                    errors.course ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">
                    {formData.category ? 'Select a course...' : 'Select category first...'}
                  </option>
                  {availableCourses.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
                {errors.course && <p className="text-red-500 text-sm mt-1">{errors.course}</p>}
              </div>
            </div>
          </div>

          {/* Learning Preferences */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-[#1E3A8A] border-b-2 border-[#10B981] pb-2">
              Learning Preferences
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="learningMode" className="block text-gray-700 mb-2">
                  Learning Mode *
                </label>
                <select
                  id="learningMode"
                  name="learningMode"
                  value={formData.learningMode}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] ${
                    errors.learningMode ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select mode...</option>
                  <option value="physical">Physical</option>
                  <option value="online">Online</option>
                </select>
                {errors.learningMode && (
                  <p className="text-red-500 text-sm mt-1">{errors.learningMode}</p>
                )}
              </div>

              <div>
                <label htmlFor="boarding" className="block text-gray-700 mb-2">
                  Boarding *
                </label>
                <select
                  id="boarding"
                  name="boarding"
                  value={formData.boarding}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] ${
                    errors.boarding ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select...</option>
                  <option value="yes">Yes, I need boarding</option>
                  <option value="no">No, I don't need boarding</option>
                </select>
                {errors.boarding && <p className="text-red-500 text-sm mt-1">{errors.boarding}</p>}
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="mb-8">
            <label htmlFor="additionalNotes" className="block text-gray-700 mb-2">
              Additional Notes (Optional)
            </label>
            <textarea
              id="additionalNotes"
              name="additionalNotes"
              value={formData.additionalNotes}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              placeholder="Any additional information you'd like to share..."
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#F59E0B] text-white py-3 rounded-lg hover:bg-[#D97706] transition-colors text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                Submit Application
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
