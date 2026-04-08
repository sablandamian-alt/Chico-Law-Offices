import { Link } from "react-router-dom";
import { Shield, Award, Users, CheckCircle, ArrowRight, Briefcase } from "lucide-react";

export default function PracticeAreas() {
  const areas = [
    { title: "Personal Injury", desc: "Maximum compensation for accidents, injuries, and wrongful death.", icon: Shield },
    { title: "Criminal Defense", desc: "Aggressive defense to protect your freedom and your record.", icon: Award },
    { title: "Family Law", desc: "Compassionate guidance through divorce, custody, and support issues.", icon: Users },
    { title: "Estate Planning", desc: "Secure your legacy with wills, trusts, and probate administration.", icon: CheckCircle },
    { title: "Business Law", desc: "Strategic counsel for contracts, formation, and litigation.", icon: Briefcase },
    { title: "DUI Defense", desc: "Specialized representation to save your license and avoid jail time.", icon: Shield },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Our Practice Areas</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Comprehensive legal representation for the Chico community. We provide experienced, aggressive advocacy across a range of legal matters.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {areas.map((area, index) => (
              <Link 
                key={index} 
                to={`/practice-areas/${area.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="group block p-8 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <area.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-700 transition-colors">{area.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">{area.desc}</p>
                <div className="flex items-center text-blue-600 font-bold group-hover:translate-x-2 transition-transform">
                  View Practice Area <ArrowRight className="ml-2 w-5 h-5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">Not sure what kind of lawyer you need?</h2>
          <p className="text-lg text-slate-600 mb-10">
            Legal issues don't always fit neatly into one category. Contact us for a free consultation, and we'll help you understand your options.
          </p>
          <Link 
            to="/free-consultation" 
            className="inline-block bg-blue-900 hover:bg-blue-800 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors shadow-lg"
          >
            Get a Free Case Evaluation
          </Link>
        </div>
      </section>
    </div>
  );
}
