import { Banknote, FileText, GraduationCap } from 'lucide-react';

const feeStructure = [
  {
    icon: FileText,
    title: 'Registration Fee',
    amount: 'MK 5,000',
    description: 'One-time registration fee for all new students',
  },
  {
    icon: Banknote,
    title: 'Initial Payment',
    amount: 'MK 10,000',
    description: 'Required upon reporting to secure your place',
  },
];

const programFees = [
  {
    icon: GraduationCap,
    title: 'ABMA Diploma',
    amount: 'MK 130,000',
    period: 'per semester',
    description: 'Professional business and management programs',
  },
  {
    icon: GraduationCap,
    title: 'TEVET Programs',
    amount: 'MK 120,000',
    period: 'per term',
    description: 'Technical education and vocational training',
  },
];

export function Fees() {
  return (
    <section id="fees" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl mb-4 text-[#1E3A8A]">Fee Structure</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Transparent and affordable fee structure to make quality education accessible
          </p>
        </div>

        {/* Initial Fees */}
        <div className="mb-12">
          <h3 className="text-2xl mb-6 text-[#1E3A8A] text-center">Initial Fees</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {feeStructure.map((fee, index) => {
              const Icon = fee.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] text-white rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 p-3 rounded-lg">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg mb-2">{fee.title}</h4>
                      <p className="text-3xl mb-2">{fee.amount}</p>
                      <p className="text-white/80 text-sm">{fee.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Program Fees */}
        <div>
          <h3 className="text-2xl mb-6 text-[#1E3A8A] text-center">Program Fees</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {programFees.map((program, index) => {
              const Icon = program.icon;
              return (
                <div
                  key={index}
                  className="bg-white border-2 border-[#10B981] rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-[#10B981]/10 p-3 rounded-lg">
                      <Icon className="h-6 w-6 text-[#10B981]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg mb-2 text-[#1E3A8A]">{program.title}</h4>
                      <div className="mb-2">
                        <span className="text-3xl text-[#1E3A8A]">{program.amount}</span>
                        <span className="text-gray-600 ml-2">{program.period}</span>
                      </div>
                      <p className="text-gray-600 text-sm">{program.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Important Note */}
        <div className="mt-8 max-w-4xl mx-auto">
          <div className="bg-[#F59E0B]/10 border-l-4 border-[#F59E0B] p-4 rounded-r-lg">
            <p className="text-gray-700">
              <span className="text-[#F59E0B]">Important:</span> All fees are payable upon
              reporting. Payment plans may be available for qualifying students.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
