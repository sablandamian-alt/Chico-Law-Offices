import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            We are here to help. Reach out to schedule your free consultation.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8">Get In Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0 mt-1">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="ml-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Phone</h3>
                    <p className="text-slate-600 mb-2">Available 24/7 for emergencies.</p>
                    <a href="tel:+15305550199" className="text-xl font-bold text-blue-600 hover:text-blue-800 transition-colors">
                      (530) 555-0199
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0 mt-1">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="ml-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Office Location</h3>
                    <p className="text-slate-600">
                      123 Main St, Suite 200<br />
                      Chico, CA 95928
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0 mt-1">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="ml-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Email</h3>
                    <a href="mailto:info@chicolaw.com" className="text-blue-600 hover:text-blue-800 transition-colors">
                      info@chicolaw.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0 mt-1">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div className="ml-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Business Hours</h3>
                    <p className="text-slate-600">
                      Monday - Friday: 8:00 AM - 6:00 PM<br />
                      Saturday - Sunday: By Appointment
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map / Image Placeholder */}
            <div className="bg-slate-100 rounded-2xl overflow-hidden min-h-[400px] relative border border-slate-200">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 p-8 text-center">
                <MapPin className="w-12 h-12 mb-4 text-slate-400" />
                <p className="text-lg font-medium">Interactive Map Integration</p>
                <p className="text-sm mt-2">123 Main St, Chico, CA 95928</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-50 border-t border-slate-200 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">Need immediate legal assistance?</h2>
          <p className="text-lg text-slate-600 mb-8">
            Fill out our secure online form to request a free, confidential consultation with one of our experienced attorneys.
          </p>
          <Link 
            to="/free-consultation" 
            className="inline-block bg-blue-900 hover:bg-blue-800 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors shadow-lg"
          >
            Go to Consultation Form
          </Link>
        </div>
      </section>
    </div>
  );
}
