import { Link, Outlet, useLocation } from "react-router-dom";
import { Phone, Menu, X, Scale, MapPin, Mail, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "../lib/utils";

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Practice Areas", path: "/practice-areas" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-slate-50">
      {/* Top Bar */}
      <div className="bg-slate-900 text-slate-300 py-2 px-4 sm:px-6 lg:px-8 text-sm hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center"><MapPin className="w-4 h-4 mr-2" /> 123 Main St, Chico, CA 95928</span>
            <span className="flex items-center"><Mail className="w-4 h-4 mr-2" /> info@chicolaw.com</span>
          </div>
          <div>
            <span className="font-medium">Available 24/7 for Emergencies</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300 border-b",
          isScrolled ? "bg-white/95 backdrop-blur-sm shadow-sm border-slate-200 py-3" : "bg-white border-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-blue-900 text-white p-2 rounded-lg group-hover:bg-blue-800 transition-colors">
              <Scale className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 leading-none">Chico Law Offices</h1>
              <p className="text-xs text-slate-500 font-medium tracking-wider uppercase mt-1 hidden sm:block">Attorneys at Law</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-blue-700",
                  location.pathname === link.path ? "text-blue-700" : "text-slate-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center space-x-4 ml-4">
              <a href="tel:+15305550199" className="flex items-center text-blue-900 font-bold hover:text-blue-700 transition-colors">
                <Phone className="w-5 h-5 mr-2" />
                (530) 555-0199
              </a>
              <Link
                to="/free-consultation"
                className="bg-blue-900 hover:bg-blue-800 text-white px-5 py-2.5 rounded-md font-semibold transition-colors text-sm shadow-sm hover:shadow-md"
              >
                Free Consultation
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <a href="tel:+15305550199" className="text-blue-900 p-2 bg-blue-50 rounded-full">
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-600 hover:text-slate-900"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[73px] z-40 bg-white border-t border-slate-200 overflow-y-auto">
          <div className="flex flex-col px-4 py-6 space-y-6">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-4"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col space-y-4 pt-4">
              <a href="tel:+15305550199" className="flex items-center justify-center w-full border-2 border-blue-900 text-blue-900 px-6 py-3 rounded-md font-bold text-lg">
                <Phone className="w-5 h-5 mr-2" />
                (530) 555-0199
              </a>
              <Link
                to="/free-consultation"
                className="flex items-center justify-center w-full bg-blue-900 text-white px-6 py-3 rounded-md font-bold text-lg"
              >
                Get a Free Consultation
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 lg:py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <Link to="/" className="flex items-center space-x-2 mb-6">
                <Scale className="w-8 h-8 text-blue-400" />
                <h2 className="text-2xl font-serif font-bold text-white">Chico Law Offices</h2>
              </Link>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Dedicated legal representation for the Chico community. We fight for your rights with experience, integrity, and proven results.
              </p>
              <div className="space-y-3">
                <a href="tel:+15305550199" className="flex items-center text-white hover:text-blue-400 transition-colors">
                  <Phone className="w-5 h-5 mr-3 text-blue-500" />
                  (530) 555-0199
                </a>
                <div className="flex items-start text-slate-300">
                  <MapPin className="w-5 h-5 mr-3 text-blue-500 mt-1 shrink-0" />
                  <span>123 Main St, Suite 200<br />Chico, CA 95928</span>
                </div>
                <a href="mailto:info@chicolaw.com" className="flex items-center text-slate-300 hover:text-blue-400 transition-colors">
                  <Mail className="w-5 h-5 mr-3 text-blue-500" />
                  info@chicolaw.com
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Practice Areas</h3>
              <ul className="space-y-3">
                {["Personal Injury", "Criminal Defense", "Family Law", "Estate Planning", "Business Law"].map((area) => (
                  <li key={area}>
                    <Link to={`/practice-areas/${area.toLowerCase().replace(/\s+/g, '-')}`} className="flex items-center text-slate-400 hover:text-white transition-colors group">
                      <ChevronRight className="w-4 h-4 mr-2 text-blue-500 group-hover:translate-x-1 transition-transform" />
                      {area}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Quick Links</h3>
              <ul className="space-y-3">
                {["About Us", "Case Results", "Testimonials", "Blog", "Contact"].map((link) => (
                  <li key={link}>
                    <Link to={`/${link.toLowerCase().replace(/\s+/g, '-')}`} className="flex items-center text-slate-400 hover:text-white transition-colors group">
                      <ChevronRight className="w-4 h-4 mr-2 text-blue-500 group-hover:translate-x-1 transition-transform" />
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Free Consultation</h3>
              <p className="text-slate-400 mb-4">
                Don't face your legal challenges alone. Contact us today for a free, confidential case review.
              </p>
              <Link
                to="/free-consultation"
                className="inline-block bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-md font-bold transition-colors w-full text-center"
              >
                Get Started Now
              </Link>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-slate-800 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} Chico Law Offices. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link to="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-slate-300">Terms of Service</Link>
              <Link to="/disclaimer" className="hover:text-slate-300">Legal Disclaimer</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
