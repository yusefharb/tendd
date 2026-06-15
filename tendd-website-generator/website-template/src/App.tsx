import traderData from './data/trader.json';
import JsonLd from './components/JsonLd';
import { Chatbot } from './components/Chatbot';
import { LeadForm } from './components/LeadForm';
import { Phone, Mail, MapPin, CheckCircle2, Star, Clock, ShieldCheck } from 'lucide-react';

function App() {
  const primaryColor = (traderData as any).color || '#2563eb';

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans" style={{ '--primary-color': primaryColor } as any}>
      <JsonLd />
      
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
              {traderData.businessName.charAt(0)}
            </div>
            <div className="text-xl md:text-2xl font-bold text-gray-900">{traderData.businessName}</div>
          </div>
          <nav className="hidden md:flex space-x-8 font-medium">
            <a href="#services" className="hover:text-primary transition">Services</a>
            <a href="#about" className="hover:text-primary transition">About</a>
            <a href="#gallery" className="hover:text-primary transition">Gallery</a>
            <a href="#contact" className="hover:text-primary transition">Contact</a>
          </nav>
          <a 
            href={`tel:${traderData.phone}`}
            className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:opacity-90 transition flex items-center gap-2"
          >
            <Phone size={18} />
            <span className="hidden sm:inline">Call Now</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src={traderData.images.hero} 
            alt="Hero" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium mb-6 border border-white/20">
              <CheckCircle2 size={16} className="text-green-400" />
              Trusted {traderData.businessType} in {traderData.area}
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Professional <span className="text-primary">{traderData.businessType}</span> Services You Can Count On
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              {traderData.about.substring(0, 160)}...
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="bg-primary text-white px-10 py-4 rounded-xl text-lg font-bold hover:opacity-90 transition text-center">
                Get a Free Quote
              </a>
              <a href="#services" className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-xl text-lg font-bold hover:bg-white/20 transition text-center">
                Our Services
              </a>
            </div>
            <div className="mt-10 flex items-center gap-8">
              <div className="flex items-center gap-2">
                <Star className="text-yellow-400 fill-yellow-400" size={20} />
                <span className="font-bold text-xl">5.0</span>
                <span className="text-gray-300">Customer Rating</span>
              </div>
              <div className="h-8 w-px bg-white/20 hidden sm:block"></div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-primary" size={20} />
                <span className="font-bold text-xl">Fully Insured</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-white border-b border-gray-100 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60 grayscale">
            <div className="text-xl font-bold italic uppercase tracking-widest">Certified Pro</div>
            <div className="text-xl font-bold italic uppercase tracking-widest">Quality Guaranteed</div>
            <div className="text-xl font-bold italic uppercase tracking-widest">Local Experts</div>
            <div className="text-xl font-bold italic uppercase tracking-widest">24/7 Available</div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-4">What We Do</h2>
            <h3 className="text-4xl font-bold mb-6 text-gray-900">Expert Solutions for Your Home & Business</h3>
            <p className="text-gray-600">We provide a wide range of {traderData.businessType.toLowerCase()} services to ensure your property is in top condition.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {traderData.services.map((service, index) => (
              <div key={index} className="group p-10 border border-gray-100 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <CheckCircle2 className="w-8 h-8 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{service}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">Professional {service.toLowerCase()} services tailored to your specific needs and budget.</p>
                <a href="#contact" className="text-primary font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Get a quote
                  <span className="text-xl">→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-900 text-white overflow-hidden">
        <div className="container mx-auto px-4 relative">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-4">Why Us</h2>
              <h3 className="text-4xl font-bold mb-8">Committed to Excellence & Reliability</h3>
              <div className="space-y-6">
                {[
                  { icon: Clock, title: "On-Time Every Time", desc: "We respect your time and always arrive as scheduled." },
                  { icon: ShieldCheck, title: "Qualified & Insured", desc: "Our team is fully certified and covered for your peace of mind." },
                  { icon: Star, title: "Quality Materials", desc: "We use only the best materials to ensure long-lasting results." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="bg-primary/20 p-3 rounded-xl h-fit">
                      <item.icon className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="absolute -inset-4 bg-primary/20 rounded-full blur-3xl"></div>
              <img 
                src={traderData.images.gallery[1]} 
                alt="Working" 
                className="relative rounded-3xl shadow-2xl w-full object-cover aspect-video md:aspect-square"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-4">Our Work</h2>
            <h3 className="text-4xl font-bold mb-6 text-gray-900">Recent Projects</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {traderData.images.gallery.map((img, i) => (
              <div key={i} className="overflow-hidden rounded-2xl aspect-[4/3] group">
                <img 
                  src={img} 
                  alt={`Project ${i+1}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-900">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {traderData.testimonials.map((t, index) => (
              <div key={index} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 relative">
                <div className="text-6xl text-primary/10 absolute top-6 left-6 font-serif">"</div>
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-xl mb-8 text-gray-700 italic relative z-10 leading-relaxed">"{t.comment}"</p>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center font-bold text-primary">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{t.name}</div>
                    <div className="text-gray-500 text-sm">Verified Customer</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gray-50 rounded-[3rem] overflow-hidden shadow-xl border border-gray-100">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-1/3 bg-primary p-12 text-white">
                <h3 className="text-3xl font-bold mb-8">Get In Touch</h3>
                <p className="text-white/80 mb-12">Have a project in mind or an emergency that needs fixing? Fill out the form or give us a call.</p>
                
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="bg-white/10 p-3 rounded-xl h-fit">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1 text-lg">Call Us</h4>
                      <a href={`tel:${traderData.phone}`} className="text-white/90 hover:underline">{traderData.phone}</a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-white/10 p-3 rounded-xl h-fit">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1 text-lg">Email Us</h4>
                      <a href={`mailto:${traderData.email}`} className="text-white/90 hover:underline">{traderData.email}</a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-white/10 p-3 rounded-xl h-fit">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1 text-lg">Service Area</h4>
                      <p className="text-white/90">{traderData.area}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:w-2/3 p-12 lg:p-20 bg-white">
                <h4 className="text-3xl font-bold mb-8 text-gray-900">Send a Message</h4>
                <LeadForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                  {traderData.businessName.charAt(0)}
                </div>
                <div className="text-2xl font-bold text-white">{traderData.businessName}</div>
              </div>
              <p className="max-w-sm mb-8">Your local professional {traderData.businessType.toLowerCase()} service provider. Quality work at transparent prices.</p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition cursor-pointer">FB</div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition cursor-pointer">IG</div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-8 text-lg">Quick Links</h4>
              <ul className="space-y-4 font-medium">
                <li><a href="#services" className="hover:text-primary transition">Services</a></li>
                <li><a href="#about" className="hover:text-primary transition">About</a></li>
                <li><a href="#gallery" className="hover:text-primary transition">Gallery</a></li>
                <li><a href="#contact" className="hover:text-primary transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-8 text-lg">Support</h4>
              <ul className="space-y-4 font-medium">
                <li><a href="#" className="hover:text-primary transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm">
              &copy; {new Date().getFullYear()} {traderData.businessName}. All rights reserved.
            </p>
            <p className="text-sm flex items-center gap-2">
              Powered by <span className="text-white font-bold font-serif">Tendd</span>
            </p>
          </div>
        </div>
      </footer>
      
      <Chatbot />
    </div>
  );
}

export default App;
