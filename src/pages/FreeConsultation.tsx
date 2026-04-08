import React, { useState } from "react";
import { Shield, CheckCircle, Lock, Phone } from "lucide-react";

export default function FreeConsultation() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    caseType: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Left Column - Copy & Trust */}
          <div>
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 font-semibold px-4 py-1.5 rounded-full text-sm mb-6">
              <Shield className="w-4 h-4" />
              <span>100% Confidential & Free</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 leading-tight">
              Get Your Free Legal Case Review Today
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Don't navigate the complex legal system alone. Tell us what happened, and our experienced attorneys will evaluate your case, explain your options, and help you determine the best path forward—at no cost to you.
            </p>
            
            <div className="space-y-6 mb-10">
              {[
                "No obligation to hire us after the consultation",
                "Direct feedback from an experienced local attorney",
                "Complete confidentiality guaranteed",
                "Available 24/7 for urgent legal matters"
              ].map((benefit, i) => (
                <div key={i} className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
                  <span className="ml-3 text-slate-700 font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-2">Need immediate assistance?</h3>
              <p className="text-slate-600 mb-4">Our legal team is standing by to take your call.</p>
              <a href="tel:+15305550199" className="flex items-center text-2xl font-bold text-blue-700 hover:text-blue-800 transition-colors">
                <Phone className="w-6 h-6 mr-3" />
                (530) 555-0199
              </a>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="relative">
            <div className="absolute inset-0 bg-blue-900 rounded-2xl transform translate-x-3 translate-y-3 opacity-10"></div>
            <div className="relative bg-white rounded-2xl shadow-xl border border-slate-100 p-8 md:p-10">
              
              {isSuccess ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Request Received</h3>
                  <p className="text-slate-600 mb-8">
                    Thank you for reaching out. A member of our legal team will contact you shortly to schedule your free consultation.
                  </p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="text-blue-600 font-semibold hover:text-blue-800"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
                    <h2 className="text-2xl font-bold text-slate-900">Request Consultation</h2>
                    <Lock className="w-5 h-5 text-slate-400" />
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none"
                        placeholder="John Doe"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none"
                          placeholder="(530) 555-0000"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">Email Address *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="caseType" className="block text-sm font-semibold text-slate-700 mb-2">Type of Legal Issue *</label>
                      <select
                        id="caseType"
                        name="caseType"
                        required
                        value={formData.caseType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none bg-white"
                      >
                        <option value="" disabled>Select a practice area</option>
                        <option value="Personal Injury">Personal Injury</option>
                        <option value="Criminal Defense">Criminal Defense</option>
                        <option value="Family Law">Family Law</option>
                        <option value="Estate Planning">Estate Planning</option>
                        <option value="Business Law">Business Law</option>
                        <option value="Other">Other / Unsure</option>
                      </select>
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">Briefly Describe Your Situation</label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none resize-none"
                        placeholder="Please provide a brief overview of your legal issue. Do not include sensitive financial or personal information."
                      ></textarea>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 rounded-md transition-colors shadow-md disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Processing...
                        </span>
                      ) : (
                        "Request Free Consultation"
                      )}
                    </button>
                    
                    <p className="text-xs text-slate-500 text-center mt-4">
                      By submitting this form, you agree to our Privacy Policy. Submitting this form does not create an attorney-client relationship.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
