import { useParams, Link } from "react-router-dom";
import { Shield, CheckCircle, ArrowRight, Phone, HelpCircle, Star } from "lucide-react";

// Mock data for practice areas
const practiceAreasData: Record<string, any> = {
  "personal-injury": {
    title: "Personal Injury Attorney in Chico, CA",
    hook: "You shouldn't have to pay for someone else's negligence.",
    description: "A serious injury can turn your life upside down in an instant. Between mounting medical bills, lost wages, and physical pain, the aftermath of an accident is overwhelming. At Chico Law Offices, we fight aggressively against insurance companies to ensure you receive the maximum compensation you deserve.",
    scenarios: [
      "Car and Motorcycle Accidents",
      "Trucking Collisions",
      "Slip and Fall Incidents",
      "Dog Bites and Animal Attacks",
      "Wrongful Death Claims"
    ],
    results: [
      { amount: "$2.5M", desc: "Settlement for a commercial truck accident victim" },
      { amount: "$850K", desc: "Jury verdict for a slip and fall resulting in spinal injury" }
    ],
    faqs: [
      { q: "How much does it cost to hire a personal injury lawyer?", a: "We work on a contingency fee basis. This means you pay nothing upfront, and we only get paid if we win your case." },
      { q: "How much is my case worth?", a: "Every case is unique. Value depends on medical expenses, lost income, future care needs, and pain and suffering. Contact us for a free evaluation." },
      { q: "How long do I have to file a claim?", a: "In California, the statute of limitations for most personal injury claims is two years from the date of the injury, but exceptions exist. It's crucial to act quickly." }
    ]
  },
  "criminal-defense": {
    title: "Criminal Defense Lawyer in Chico, CA",
    hook: "Your freedom and your future are on the line. Don't face the prosecution alone.",
    description: "Being charged with a crime is one of the most terrifying experiences you can face. The criminal justice system is complex and unforgiving. You need a fierce advocate who knows the local courts and will fight tirelessly to protect your rights, your record, and your freedom.",
    scenarios: [
      "DUI and Traffic Offenses",
      "Drug Possession and Sales",
      "Assault and Battery",
      "Theft and Property Crimes",
      "Domestic Violence Allegations"
    ],
    results: [
      { amount: "Dismissed", desc: "Felony drug trafficking charges dismissed due to illegal search" },
      { amount: "Acquitted", desc: "Not guilty verdict in a complex domestic violence trial" }
    ],
    faqs: [
      { q: "Should I speak to the police?", a: "No. You have the right to remain silent. Politely decline to answer questions until your attorney is present." },
      { q: "Can my record be expunged?", a: "Many convictions in California can be expunged. We can review your record to determine your eligibility." },
      { q: "What is the difference between a misdemeanor and a felony?", a: "Misdemeanors carry a maximum penalty of up to one year in county jail. Felonies are more serious and can result in state prison time." }
    ]
  }
};

export default function PracticeAreaDetail() {
  const { slug } = useParams<{ slug: string }>();
  
  // Fallback data if slug not found
  const data = practiceAreasData[slug || ""] || {
    title: "Legal Services in Chico, CA",
    hook: "Experienced legal representation when you need it most.",
    description: "We provide comprehensive legal services tailored to your specific situation. Our experienced attorneys are dedicated to achieving the best possible outcome for your case.",
    scenarios: ["Comprehensive Legal Strategy", "Negotiation and Settlement", "Trial Representation"],
    results: [],
    faqs: []
  };

  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="bg-slate-900 text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000" 
            alt="Law firm background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <Link to="/practice-areas" className="text-blue-400 hover:text-blue-300 text-sm font-semibold mb-6 inline-block flex items-center">
              &larr; Back to Practice Areas
            </Link>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight">
              {data.title}
            </h1>
            <p className="text-xl text-blue-100 mb-10 font-medium border-l-4 border-blue-500 pl-4 py-1">
              {data.hook}
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/free-consultation" 
                className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg text-center transition-all shadow-lg flex items-center justify-center"
              >
                Get a Free Case Review
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* MAIN CONTENT */}
        <div className="lg:col-span-2 space-y-12">
          
          <section>
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">Understanding Your Situation</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              {data.description}
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              We understand the stress and uncertainty you are facing. Our goal is to take the legal burden off your shoulders so you can focus on moving forward. We handle all communication, investigation, and negotiation on your behalf.
            </p>
          </section>

          <section className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Cases We Handle</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.scenarios.map((scenario: string, i: number) => (
                <li key={i} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-blue-600 mr-3 shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">{scenario}</span>
                </li>
              ))}
            </ul>
          </section>

          {data.results.length > 0 && (
            <section>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Proven Results</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {data.results.map((result: any, i: number) => (
                  <div key={i} className="border-l-4 border-blue-600 pl-6 py-2">
                    <div className="text-3xl font-bold text-slate-900 mb-2">{result.amount}</div>
                    <p className="text-slate-600">{result.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500 mt-4 italic">* Past results do not guarantee future outcomes.</p>
            </section>
          )}

          {data.faqs.length > 0 && (
            <section>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                <HelpCircle className="w-6 h-6 mr-2 text-blue-600" />
                Frequently Asked Questions
              </h3>
              <div className="space-y-6">
                {data.faqs.map((faq: any, i: number) => (
                  <div key={i} className="border-b border-slate-200 pb-6 last:border-0">
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{faq.q}</h4>
                    <p className="text-slate-600">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>

        {/* SIDEBAR */}
        <div className="lg:col-span-1 space-y-8">
          
          {/* Contact Widget */}
          <div className="bg-blue-900 text-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-serif font-bold mb-4">Speak With an Attorney Today</h3>
            <p className="text-blue-100 mb-6">
              Don't wait to get the legal help you need. Contact us now for a free, confidential consultation.
            </p>
            <a 
              href="tel:+15305550199" 
              className="flex items-center justify-center w-full bg-white text-blue-900 font-bold py-3 rounded-md mb-4 hover:bg-blue-50 transition-colors"
            >
              <Phone className="w-5 h-5 mr-2" />
              (530) 555-0199
            </a>
            <Link 
              to="/free-consultation" 
              className="flex items-center justify-center w-full bg-blue-700 text-white border border-blue-600 font-bold py-3 rounded-md hover:bg-blue-600 transition-colors"
            >
              Request Consultation
            </Link>
          </div>

          {/* Trust Widget */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-center mb-4">
              <Shield className="w-12 h-12 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-center text-slate-900 mb-4">Why Choose Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center text-slate-700">
                <CheckCircle className="w-5 h-5 text-green-500 mr-3" /> 25+ Years Experience
              </li>
              <li className="flex items-center text-slate-700">
                <CheckCircle className="w-5 h-5 text-green-500 mr-3" /> Free Initial Consultation
              </li>
              <li className="flex items-center text-slate-700">
                <CheckCircle className="w-5 h-5 text-green-500 mr-3" /> Local Chico Attorneys
              </li>
              <li className="flex items-center text-slate-700">
                <CheckCircle className="w-5 h-5 text-green-500 mr-3" /> Aggressive Representation
              </li>
            </ul>
          </div>

          {/* Review Widget */}
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
            <div className="flex text-yellow-400 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <p className="text-slate-700 italic mb-4">
              "They took my case when others wouldn't and fought hard for me. I couldn't be happier with the result. Highly professional and responsive."
            </p>
            <p className="font-bold text-slate-900 text-sm">— Michael T.</p>
          </div>

        </div>
      </div>
    </div>
  );
}
