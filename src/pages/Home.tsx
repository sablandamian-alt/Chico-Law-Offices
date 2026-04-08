import { Link } from "react-router-dom";
import { ArrowRight, Shield, Award, Users, Phone, CheckCircle, Star, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000" 
            alt="Law firm office" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center space-x-2 bg-blue-900/50 border border-blue-800 rounded-full px-4 py-1.5 mb-6">
              <MapPin className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-100">Serving Chico & Butte County</span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
              Protecting Your Rights.<br />
              <span className="text-blue-400">Securing Your Future.</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
              When you're facing a legal challenge, experience matters. Chico Law Offices provides aggressive, results-driven representation for individuals and businesses.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/free-consultation" 
                className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg text-center transition-all shadow-lg hover:shadow-blue-600/25 flex items-center justify-center"
              >
                Get Your Free Case Review
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a 
                href="tel:+15305550199" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-md font-bold text-lg text-center transition-all flex items-center justify-center"
              >
                <Phone className="mr-2 w-5 h-5" />
                Call (530) 555-0199
              </a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div variants={fadeIn} className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl font-bold text-white mb-1">25+</div>
                <div className="text-sm text-slate-400 uppercase tracking-wider">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">$50M+</div>
                <div className="text-sm text-slate-400 uppercase tracking-wider">Recovered</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">1k+</div>
                <div className="text-sm text-slate-400 uppercase tracking-wider">Cases Won</div>
              </div>
              <div>
                <div className="flex text-yellow-400 mb-2 mt-2">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <div className="text-sm text-slate-400 uppercase tracking-wider">5-Star Rated</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PRACTICE AREAS SNAPSHOT */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Our Practice Areas</h2>
            <p className="text-lg text-slate-600">
              We offer comprehensive legal services tailored to your specific needs. Select an area below to learn how we can help you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Personal Injury", desc: "Maximum compensation for accidents, injuries, and wrongful death.", icon: Shield },
              { title: "Criminal Defense", desc: "Aggressive defense to protect your freedom and your record.", icon: Award },
              { title: "Family Law", desc: "Compassionate guidance through divorce, custody, and support issues.", icon: Users },
              { title: "Estate Planning", desc: "Secure your legacy with wills, trusts, and probate administration.", icon: CheckCircle },
              { title: "Business Law", desc: "Strategic counsel for contracts, formation, and litigation.", icon: ArrowRight },
              { title: "DUI Defense", desc: "Specialized representation to save your license and avoid jail time.", icon: Shield },
            ].map((area, index) => (
              <Link 
                key={index} 
                to={`/practice-areas/${area.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="group block p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <area.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">{area.title}</h3>
                <p className="text-slate-600 mb-6">{area.desc}</p>
                <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform">
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US & LOCAL AUTHORITY */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block bg-blue-100 text-blue-800 font-semibold px-4 py-1.5 rounded-full text-sm mb-6">
                Why Choose Chico Law Offices
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">
                Local Roots. <br className="hidden lg:block" />
                Fierce Advocacy.
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We aren't a massive, impersonal firm where you're just a case number. We are deeply rooted in the Chico community, offering personalized, high-caliber legal representation.
              </p>
              
              <ul className="space-y-6">
                {[
                  { title: "Direct Attorney Access", desc: "You work directly with your lawyer, not just paralegals or assistants." },
                  { title: "Proven Track Record", desc: "Decades of combined experience with a history of successful verdicts and settlements." },
                  { title: "Local Court Knowledge", desc: "Deep understanding of Butte County courts, judges, and local legal procedures." }
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <CheckCircle className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-600 mt-1">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-blue-600 rounded-2xl transform translate-x-4 translate-y-4 opacity-20"></div>
              <img 
                src="https://images.unsplash.com/photo-1505664173691-a28166fc1526?auto=format&fit=crop&q=80&w=1000" 
                alt="Chico Law Offices Team" 
                className="relative rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-slate-100 max-w-xs">
                <div className="flex items-center space-x-4 mb-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <span className="font-bold text-slate-900">5.0 Rating</span>
                </div>
                <p className="text-sm text-slate-600 italic">"The team at Chico Law Offices treated me like family and got my case dismissed. Highly recommended."</p>
                <p className="text-xs font-bold text-slate-900 mt-2">— Sarah M., Chico Resident</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Our Simple 4-Step Process</h2>
            <p className="text-lg text-slate-600">
              Legal issues are stressful. Our process is designed to take the burden off your shoulders from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-200 z-0"></div>

            {[
              { step: "01", title: "Contact Us", desc: "Reach out via phone or form to schedule your free initial consultation." },
              { step: "02", title: "Consultation", desc: "We listen to your story, review the facts, and explain your legal options." },
              { step: "03", title: "Strategy", desc: "We build a customized, aggressive legal strategy tailored to your goals." },
              { step: "04", title: "Resolution", desc: "We fight tirelessly in or out of court to achieve the best possible outcome." }
            ].map((item, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-white border-4 border-slate-50 rounded-full flex items-center justify-center shadow-lg mb-6 relative">
                  <div className="absolute inset-2 bg-blue-50 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-blue-700">{item.step}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STRONG CTA SECTION */}
      <section className="py-24 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Ready to Protect Your Rights?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Time is often critical in legal matters. Don't wait to get the representation you deserve. Contact us today for a free, confidential consultation.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link 
              to="/free-consultation" 
              className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-4 rounded-md font-bold text-lg transition-colors w-full sm:w-auto shadow-xl"
            >
              Get Your Free Case Review
            </Link>
            <span className="text-blue-200 font-medium">or</span>
            <a 
              href="tel:+15305550199" 
              className="flex items-center text-white text-2xl font-bold hover:text-blue-200 transition-colors"
            >
              <Phone className="w-6 h-6 mr-3" />
              (530) 555-0199
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
