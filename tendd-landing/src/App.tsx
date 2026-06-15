import { CheckCircle2, MessageSquare, Zap, Shield, Phone, ArrowRight, Star, BarChart3, Globe, Zap as ZapIcon, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-primary/20">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-primary font-bold text-2xl">
            <ZapIcon className="fill-current" />
            <span className="tracking-tight text-slate-900">Tendd</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 font-medium">
            <a href="#how-it-works" className="hover:text-primary transition">How it Works</a>
            <a href="#features" className="hover:text-primary transition">Features</a>
            <a href="#pricing" className="hover:text-primary transition">Pricing</a>
          </nav>
          <div className="flex items-center gap-4">
            <button className="hidden sm:block font-medium hover:text-primary transition cursor-pointer">Login</button>
            <button className="bg-primary text-white px-6 py-2.5 rounded-full font-bold hover:shadow-lg hover:shadow-primary/30 transition cursor-pointer">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 text-center lg:text-left">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-6"
              >
                <Zap size={16} />
                Now with AI Voice Receptionist
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight"
              >
                The All-in-One Sales Engine for <span className="text-primary">Tradespeople</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0"
              >
                Captures leads 24/7, automates quotes, and keeps your calendar full. Stop chasing work and start doing it.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
              >
                <button className="bg-primary text-white px-10 py-4 rounded-2xl text-lg font-bold hover:shadow-xl hover:shadow-primary/40 transition flex items-center justify-center gap-2 cursor-pointer">
                  Start Your Free Trial <ArrowRight size={20} />
                </button>
                <button className="bg-slate-100 text-slate-900 px-10 py-4 rounded-2xl text-lg font-bold hover:bg-slate-200 transition cursor-pointer">
                  Watch Demo
                </button>
              </motion.div>
              <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 grayscale opacity-60">
                <div className="flex items-center gap-1 font-bold italic">★ Trustpilot</div>
                <div className="font-bold border-l border-slate-300 pl-6">Google Rated 4.9/5</div>
              </div>
            </div>
            <div className="flex-1 relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="relative bg-slate-900 rounded-[2.5rem] p-4 shadow-2xl border-8 border-slate-100"
              >
                <div className="bg-white rounded-[1.5rem] overflow-hidden">
                  {/* Mock dashboard interface */}
                  <div className="bg-slate-50 p-6 border-b border-slate-100 flex justify-between items-center">
                    <div className="w-24 h-4 bg-slate-200 rounded"></div>
                    <div className="w-8 h-8 bg-primary rounded-full"></div>
                  </div>
                  <div className="p-8 space-y-6">
                    <div className="flex gap-4">
                      <div className="flex-1 bg-primary/5 p-6 rounded-2xl border border-primary/10">
                        <div className="text-primary text-sm font-bold mb-1 uppercase tracking-wider">New Leads</div>
                        <div className="text-3xl font-extrabold text-slate-900">42</div>
                      </div>
                      <div className="flex-1 bg-green-50 p-6 rounded-2xl border border-green-100">
                        <div className="text-green-600 text-sm font-bold mb-1 uppercase tracking-wider">Revenue</div>
                        <div className="text-3xl font-extrabold text-slate-900">£12,450</div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="h-12 bg-slate-50 rounded-xl border border-slate-100 w-full flex items-center px-4 gap-4">
                        <div className="w-8 h-8 bg-blue-100 rounded-full"></div>
                        <div className="flex-1 h-3 bg-slate-200 rounded"></div>
                        <div className="w-16 h-3 bg-green-200 rounded"></div>
                      </div>
                      <div className="h-12 bg-slate-50 rounded-xl border border-slate-100 w-full flex items-center px-4 gap-4">
                        <div className="w-8 h-8 bg-purple-100 rounded-full"></div>
                        <div className="flex-1 h-3 bg-slate-200 rounded"></div>
                        <div className="w-16 h-3 bg-green-200 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
              {/* Floating notification element */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 bg-white shadow-2xl rounded-2xl p-4 border border-slate-100 flex items-center gap-4 z-20"
              >
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-medium">AI Receptionist</div>
                  <div className="font-bold text-sm text-slate-900">New Booking Confirmed</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 border-t border-slate-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-4">How It Works</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-16 tracking-tight text-slate-900">Your sales engine on autopilot</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto relative">
            <div className="hidden md:block absolute top-24 left-0 w-full h-0.5 bg-slate-100 -z-10"></div>
            
            {[
              {
                step: "01",
                title: "Onboard in Minutes",
                desc: "Tell us about your business, services, and pricing. We'll generate your professional website and AI assistants instantly."
              },
              {
                step: "02",
                title: "Capture Every Lead",
                desc: "Our AI handles calls, web chats, and social DMs 24/7. It qualifies leads, answers FAQs, and books them in."
              },
              {
                step: "03",
                title: "Scale Your Business",
                desc: "Focus on the tools while Tendd handles the follow-ups, quotes, and reminders. Watch your revenue grow."
              }
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-20 h-20 bg-white border-4 border-slate-50 shadow-xl rounded-full flex items-center justify-center text-primary text-2xl font-black mb-8 relative z-10">
                  {s.step}
                </div>
                <h4 className="text-2xl font-bold mb-4 text-slate-900">{s.title}</h4>
                <p className="text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-4">Features</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-16 tracking-tight text-slate-900">Everything you need to grow</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              {
                icon: Globe,
                title: "AI-Optimized Website",
                desc: "Get a professional, SEO-ready site on your own tenddapp.uk subdomain. Built to rank on Google and ChatGPT search."
              },
              {
                icon: MessageSquare,
                title: "Smart Chatbot",
                desc: "Captures leads while you're on the tools. Asks all the right questions and generates instant quotes based on your rules."
              },
              {
                icon: Phone,
                title: "AI Voice Receptionist",
                desc: "Never miss another call. Our AI answers your phone, answers FAQs, and books jobs directly into your calendar."
              },
              {
                icon: Zap,
                title: "Missed-Call Text-Back",
                desc: "If you don't answer, we instantly text the customer back with a booking link so they don't call the next guy."
              },
              {
                icon: Shield,
                title: "GMB Sync",
                desc: "Keep your Google Business Profile updated automatically. Post offers, photos, and sync your working hours."
              },
              {
                icon: BarChart3,
                title: "Advanced Analytics",
                desc: "Track every lead, every call, and every penny. Know exactly where your best jobs are coming from."
              }
            ].map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition duration-300 group">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition duration-300">
                  <f.icon size={28} />
                </div>
                <h4 className="text-2xl font-bold mb-4 text-slate-900">{f.title}</h4>
                <p className="text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-4">Success Stories</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-16 tracking-tight text-slate-900">Loved by tradespeople</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
            {[
              {
                name: "Dave Richardson",
                role: "Plumber",
                text: "Tendd changed my life. I used to spend my evenings answering missed calls and DMs. Now the AI handles it and I wake up to a full calendar."
              },
              {
                name: "Sarah Evans",
                role: "Electrician",
                text: "The automated quoting is a game changer. Customers get an estimate instantly and they book right then and there. My conversion rate has doubled."
              },
              {
                name: "Mike Thompson",
                role: "Landscaper",
                text: "The SEO website they built me ranks #1 in my area. I don't even pay for ads anymore. Best investment I've made for my business."
              }
            ].map((t, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm relative">
                <Quote className="absolute top-8 right-8 text-slate-100" size={48} />
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-600 mb-8 italic leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-full"></div>
                  <div>
                    <div className="font-bold text-slate-900">{t.name}</div>
                    <div className="text-slate-500 text-sm">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-slate-900 text-white rounded-[4rem] mx-4 md:mx-10 my-10 px-4 md:px-0">
        <div className="container mx-auto text-center">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-4">Pricing</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-16 tracking-tight text-white">Simple, transparent plans</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Starter",
                price: "49",
                desc: "Perfect for new sole traders",
                features: ["AI Website", "Lead Capture Bot", "Basic Quote Gen", "SMS Notifications"]
              },
              {
                name: "Growth",
                price: "99",
                desc: "For busy tradespeople scale",
                features: ["Everything in Starter", "AI Voice Receptionist", "Calendar Booking", "Google Profile Sync"],
                featured: true
              },
              {
                name: "Pro",
                price: "149",
                desc: "The complete sales engine",
                features: ["Everything in Growth", "Social DM Autoreply", "Priority Support", "Advanced Analytics"]
              }
            ].map((p, i) => (
              <div key={i} className={`p-10 rounded-[3rem] border transition ${p.featured ? 'bg-white text-slate-900 border-white shadow-2xl relative scale-105' : 'bg-slate-800/50 border-slate-700 text-white'}`}>
                {p.featured && <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">Most Popular</div>}
                <div className="text-2xl font-bold mb-2">{p.name}</div>
                <div className="flex items-end justify-center gap-1 mb-4">
                  <span className="text-4xl font-extrabold leading-none">£{p.price}</span>
                  <span className={p.featured ? 'text-slate-500' : 'text-slate-400'}>/mo</span>
                </div>
                <p className={`mb-8 ${p.featured ? 'text-slate-500' : 'text-slate-400'}`}>{p.desc}</p>
                <div className="space-y-4 mb-10 text-left">
                  {p.features.map((f, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-primary" />
                      <span className="font-medium">{f}</span>
                    </div>
                  ))}
                </div>
                <button className={`w-full py-4 rounded-2xl font-bold transition cursor-pointer ${p.featured ? 'bg-primary text-white hover:bg-blue-600' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                  Choose {p.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/30">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">Ready to win back your evenings?</h2>
              <p className="text-xl text-white/80 mb-12">Join 500+ tradespeople using Tendd to automate their business. No credit card required to start.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="bg-white text-primary px-12 py-5 rounded-2xl text-xl font-extrabold hover:shadow-2xl transition cursor-pointer">
                  Start Your 14-Day Free Trial
                </button>
                <button className="bg-primary-foreground/10 backdrop-blur text-white border border-white/30 px-12 py-5 rounded-2xl text-xl font-extrabold hover:bg-white/20 transition cursor-pointer">
                  Talk to Sales
                </button>
              </div>
              <p className="mt-8 text-sm text-white/60">No contract, cancel anytime. 2-minute setup.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-20 border-t border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 text-primary font-bold text-2xl mb-8">
                <ZapIcon className="fill-current" />
                <span className="text-slate-900 tracking-tight">Tendd</span>
              </div>
              <p className="text-slate-500 max-w-sm mb-8 leading-relaxed">
                The AI-powered growth platform designed specifically for plumbers, electricians, landscapers, and small service businesses.
              </p>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center hover:bg-primary hover:text-white transition cursor-pointer font-bold">𝕏</div>
                <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center hover:bg-primary hover:text-white transition cursor-pointer font-bold">in</div>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-8 font-display uppercase tracking-widest text-xs">Product</h4>
              <ul className="space-y-4 text-slate-500 font-medium">
                <li><a href="#" className="hover:text-primary transition">Features</a></li>
                <li><a href="#" className="hover:text-primary transition">AI Website</a></li>
                <li><a href="#" className="hover:text-primary transition">Chatbot</a></li>
                <li><a href="#" className="hover:text-primary transition">AI Receptionist</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-8 font-display uppercase tracking-widest text-xs">Company</h4>
              <ul className="space-y-4 text-slate-500 font-medium">
                <li><a href="#" className="hover:text-primary transition">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-400 text-sm font-medium">
              &copy; {new Date().getFullYear()} Tendd Ltd. All rights reserved.
            </p>
            <div className="flex gap-8 text-sm text-slate-400 font-medium">
              <a href="#" className="hover:text-primary transition">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
