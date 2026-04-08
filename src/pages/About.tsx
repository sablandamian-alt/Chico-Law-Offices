import { Link } from "react-router-dom";
import { Award, BookOpen, Users, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">About Chico Law Offices</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Dedicated to justice. Committed to our community. Fierce advocates for your rights.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">Our Story</h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  Founded over two decades ago, Chico Law Offices was built on a simple premise: everyone deserves high-quality, aggressive legal representation, regardless of their background or the size of their opponent.
                </p>
                <p>
                  We are deeply rooted in the Chico community. We know the local courts, the judges, and the opposing counsel. This local insight, combined with our extensive trial experience, gives our clients a distinct advantage.
                </p>
                <p>
                  Unlike large, impersonal firms where cases are handed off to junior associates or paralegals, we believe in direct attorney-client relationships. When you hire us, you work directly with the attorney handling your case.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-blue-100 rounded-2xl transform translate-x-4 translate-y-4 -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000" 
                alt="Law office" 
                className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-slate-600">
              These principles guide everything we do, from our first consultation to the final resolution of your case.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Excellence</h3>
              <p className="text-slate-600">We hold ourselves to the highest standards of legal practice, constantly updating our knowledge and refining our trial strategies.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Compassion</h3>
              <p className="text-slate-600">We treat every client with empathy and respect, understanding that you are coming to us during a difficult time in your life.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Integrity</h3>
              <p className="text-slate-600">We provide honest, straightforward advice. We won't make false promises, but we will promise to fight tirelessly for you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Let Our Experience Work For You</h2>
          <p className="text-xl text-blue-100 mb-10">
            Contact Chico Law Offices today to schedule a free, confidential consultation with an experienced attorney.
          </p>
          <Link 
            to="/free-consultation" 
            className="inline-flex items-center bg-white text-blue-900 hover:bg-blue-50 px-8 py-4 rounded-md font-bold text-lg transition-colors shadow-xl"
          >
            Get Started <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
