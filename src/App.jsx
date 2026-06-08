import React, { useState, useEffect } from 'react';

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [counters, setCounters] = useState({ clients: 0, projects: 0, support: 0 });
  const [isVisible, setIsVisible] = useState(false);

  // Counter animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 500);
    
    if (isVisible) {
      const animateCounter = (target, field) => {
        let start = 0;
        const increment = target / 50;
        const interval = setInterval(() => {
          start += increment;
          if (start >= target) {
            setCounters(prev => ({ ...prev, [field]: target }));
            clearInterval(interval);
          } else {
            setCounters(prev => ({ ...prev, [field]: Math.floor(start) }));
          }
        }, 30);
      };
      
      animateCounter(50, 'clients');
      animateCounter(120, 'projects');
      animateCounter(24, 'support');
    }
    
    return () => clearTimeout(timer);
  }, [isVisible]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`✨ Thank you for subscribing with: ${email} ✨`);
    setEmail('');
  };

  return (
    <div className="bg-white text-gray-800 font-sans antialiased overflow-x-hidden">
      
      {/* Custom Animations CSS */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.5); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes bounceX {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(10px); }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.05); }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 5px rgba(99, 102, 241, 0.3); }
          50% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.8); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fadeInUp { animation: fadeInUp 0.8s ease forwards; }
        .animate-fadeInLeft { animation: fadeInLeft 0.8s ease forwards; }
        .animate-fadeInRight { animation: fadeInRight 0.8s ease forwards; }
        .animate-zoomIn { animation: zoomIn 0.6s ease forwards; }
        .animate-bounce { animation: bounce 2s ease-in-out infinite; }
        .animate-bounceX { animation: bounceX 1s ease-in-out infinite; }
        .animate-spin { animation: spin 3s linear infinite; }
        .animate-spin-slow { animation: spin 8s linear infinite; }
        .animate-pulse-slow { animation: pulse 2s ease-in-out infinite; }
        .animate-shake { animation: shake 0.5s ease-in-out; }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-600 { animation-delay: 0.6s; }
        
        .hover-scale { transition: transform 0.3s ease; }
        .hover-scale:hover { transform: scale(1.05); }
        
        .hover-lift { transition: all 0.3s ease; }
        .hover-lift:hover { transform: translateY(-8px); box-shadow: 0 20px 25px -12px rgba(0, 0, 0, 0.2); }
        
        .card-hover { transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
        .card-hover:hover { transform: translateY(-10px) scale(1.02); box-shadow: 0 25px 35px -12px rgba(0, 0, 0, 0.25); }
      `}</style>

      {/* NAVBAR with animation */}
      <nav className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 transition-all duration-300 animate-fadeInDown">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent animate-pulse-slow hover:animate-bounce cursor-pointer">
              ✨ DevLearn ✨
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'Services', 'About', 'Projects', 'Contact'].map((item, idx) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className="relative hover:text-indigo-600 transition-all duration-300 group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </div>
            
            <button className="hidden md:block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 animate-glow">
              Get Started →
            </button>
            
            {/* Mobile menu button */}
            <button 
              className="md:hidden text-gray-600 transition-transform duration-300 hover:rotate-90" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
          
          {/* Mobile Menu */}
          <div className={`md:hidden transition-all duration-500 overflow-hidden ${mobileMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
            <div className="space-y-3 pb-3">
              {['Home', 'Services', 'About', 'Projects', 'Contact'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className="block hover:text-indigo-600 transition-all duration-300 hover:translate-x-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-72 h-72 bg-white/10 rounded-full -top-36 -left-36 animate-spin-slow"></div>
          <div className="absolute w-96 h-96 bg-white/5 rounded-full bottom-0 right-0 animate-spin" style={{ animationDirection: 'reverse' }}></div>
          <div className="absolute w-48 h-48 bg-white/10 rounded-full top-1/2 left-1/3 animate-float"></div>
        </div>
        
        <div className="container mx-auto px-6 py-24 md:py-32 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-indigo-200 font-semibold tracking-wider uppercase mb-4 animate-bounce inline-block">
              🚀 Welcome to DevLearn 🚀
            </p>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight animate-fadeInUp">
              Modern Web <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-400 animate-pulse-slow">
                Development
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-indigo-100 mb-6 animate-fadeInUp delay-200">
              Build Modern Websites with <span className="font-bold underline decoration-white/30 hover:decoration-2 transition-all animate-bounceX inline-block">React & Tailwind CSS</span>
            </p>
            <p className="text-lg text-indigo-100 max-w-2xl mx-auto mb-10 animate-fadeInUp delay-300">
              We create fast, responsive, and beautiful websites with the latest technologies.
            </p>
            <div className="flex flex-wrap gap-4 justify-center animate-zoomIn delay-400">
              <a href="#" className="bg-white text-indigo-600 font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:animate-shake">
                Get Started →
              </a>
              <a href="#" className="border-2 border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-indigo-600 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                Learn More
              </a>
            </div>
            
            {/* Stats row with counter animation */}
            <div className="flex flex-wrap justify-center gap-8 mt-16 pt-8 border-t border-white/20">
              <div className="text-center transform hover:scale-110 transition-all duration-300 animate-fadeInUp delay-500">
                <div className="text-4xl font-bold bg-white/20 rounded-full px-4 py-2 inline-block">{counters.clients}+</div>
                <div className="text-indigo-200 mt-2">Happy Clients</div>
              </div>
              <div className="text-center transform hover:scale-110 transition-all duration-300 animate-fadeInUp delay-600">
                <div className="text-4xl font-bold bg-white/20 rounded-full px-4 py-2 inline-block">{counters.projects}+</div>
                <div className="text-indigo-200 mt-2">Projects Done</div>
              </div>
              <div className="text-center transform hover:scale-110 transition-all duration-300 animate-fadeInUp delay-700">
                <div className="text-4xl font-bold bg-white/20 rounded-full px-4 py-2 inline-block">{counters.support}/7</div>
                <div className="text-indigo-200 mt-2">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider animate-pulse-slow">✨ Why Choose Us ✨</p>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900 animate-fadeInUp">Our Key Features</h2>
            <p className="text-gray-600 mt-4 animate-fadeInUp delay-100">We provide the best solutions for your business with modern technologies.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { emoji: '⚡', title: 'Fast Performance', desc: 'Lightning fast websites with optimized code and modern architecture.', color: 'from-yellow-400 to-orange-500', delay: 0 },
              { emoji: '📱', title: 'Responsive Design', desc: 'Perfect layout on all devices - mobile, tablet, and desktop.', color: 'from-green-400 to-emerald-500', delay: 100 },
              { emoji: '🧼', title: 'Clean Code', desc: 'Well-structured, maintainable code following best practices.', color: 'from-blue-400 to-indigo-500', delay: 200 }
            ].map((feature, idx) => (
              <div key={idx} className={`card-hover bg-white rounded-2xl shadow-lg p-8 text-center cursor-pointer animate-fadeInUp delay-${300 + feature.delay}`}>
                <div className={`w-20 h-20 bg-gradient-to-br ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 hover:rotate-12 hover:scale-110`}>
                  <span className="text-4xl animate-bounce">{feature.emoji}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-indigo-600 transition-colors">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider animate-bounce">🚀 WHAT WE OFFER 🚀</p>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900 animate-fadeInRight">Our Services</h2>
            <p className="text-gray-600 mt-4 animate-fadeInLeft">We provide the best solutions for your business.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { emoji: '💻', title: 'Web Development', desc: 'Modern responsive websites using React, Tailwind CSS and more.' },
              { emoji: '📱', title: 'Mobile Development', desc: 'Cross-platform mobile apps for iOS and Android.' },
              { emoji: '🎨', title: 'UI/UX Design', desc: 'Beautiful and user-friendly interfaces for your products.' }
            ].map((service, idx) => (
              <div key={idx} className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fadeInUp" style={{ animationDelay: `${0.2 + idx * 0.15}s` }}>
                <div className="text-6xl mb-4 group-hover:animate-bounce transition-all duration-300">{service.emoji}</div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 transition-all duration-300">{service.title}</h3>
                <p className="text-gray-600 group-hover:text-gray-700">{service.desc}</p>
                <div className="mt-4 w-12 h-1 bg-indigo-600 rounded-full group-hover:w-full transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 animate-fadeInLeft">
              <p className="text-indigo-600 font-semibold uppercase tracking-wide animate-pulse-slow">📖 ABOUT US 📖</p>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900 mb-4 animate-fadeInUp">
                We are passionate about modern web development.
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6 animate-fadeInUp delay-100">
                Our team of developers and designers build beautiful, fast and modern websites that help businesses grow.
              </p>
              <div className="flex gap-6">
                {['50+ Happy Clients', '120+ Projects Done'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 group cursor-pointer animate-fadeInUp delay-200" style={{ animationDelay: `${0.3 + idx * 0.1}s` }}>
                    <div className="w-3 h-3 bg-indigo-600 rounded-full group-hover:scale-150 group-hover:rotate-45 transition-all duration-300"></div>
                    <span className="text-gray-700 group-hover:text-indigo-600 transition-colors">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex-1 animate-fadeInRight">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-1 hover:scale-105 transition-all duration-500 animate-glow">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80" 
                  alt="Team working" 
                  className="rounded-2xl w-full h-80 object-cover hover:opacity-90 transition-all duration-300 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 animate-fadeInUp">🎯 Recent Projects 🎯</h2>
            <p className="text-gray-600 mt-2 animate-fadeInUp delay-100">Check out our latest work</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'TaskFlow', title: 'Task Management App', desc: 'Manage your tasks efficiently with our powerful app.', gradient: 'from-cyan-400 to-blue-500', delay: 0 },
              { name: 'IronFit', title: 'Fitness Website', desc: 'Train hard, stay strong with our fitness platform.', gradient: 'from-emerald-400 to-green-600', delay: 150 },
              { name: 'MarketHub', title: 'E-commerce Store', desc: 'Discover latest products from top brands.', gradient: 'from-amber-400 to-orange-500', delay: 300 }
            ].map((project, idx) => (
              <div key={idx} className="group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fadeInUp" style={{ animationDelay: `${0.2 + project.delay/1000}s` }}>
                <div className={`h-56 bg-gradient-to-r ${project.gradient} flex items-center justify-center text-white text-3xl font-bold group-hover:scale-110 transition-all duration-500 cursor-pointer`}>
                  {project.name}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-600 transition-colors">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.desc}</p>
                  <a href="#" className="text-indigo-600 font-semibold inline-flex items-center gap-1 group-hover:gap-3 transition-all duration-300 group-hover:text-purple-600 group-hover:animate-bounceX">
                    Learn More →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 animate-bounce">💬 What Our Clients Say 💬</h2>
            <p className="text-gray-600 mt-2 animate-fadeInUp">Trusted by businesses worldwide</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { text: 'Amazing team! They delivered our project on time and exceeded expectations.', author: 'John Doe', stars: 5, delay: 0 },
              { text: 'Professional, creative, and highly skilled developers. Highly recommend!', author: 'Jane Smith', stars: 5, delay: 150 },
              { text: 'Great communication and outstanding results. Will work with them again.', author: 'Mike Johnson', stars: 5, delay: 300 }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:scale-105 cursor-pointer animate-fadeInUp" style={{ animationDelay: `${0.2 + testimonial.delay/1000}s` }}>
                <div className="flex gap-1 text-yellow-400 mb-4 text-xl animate-pulse-slow">
                  {'★'.repeat(testimonial.stars)}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                <div className="font-semibold text-indigo-600">{testimonial.author}</div>
                <div className="mt-3 w-12 h-1 bg-indigo-600 rounded-full group-hover:w-24 transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 md:p-12 hover:scale-105 transition-all duration-500 animate-glow">
            <div className="text-center mb-8 text-white">
              <h2 className="text-3xl font-bold animate-pulse-slow">📞 CONTACT US 📞</h2>
              <p className="mt-2 text-lg animate-bounce">Get in Touch</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8 text-white">
              {[
                { icon: '✉️', title: 'Email', info: 'info@devlearn.com' },
                { icon: '📞', title: 'Phone', info: '+252 61 2345678' },
                { icon: '📍', title: 'Location', info: 'Mogadishu, Somalia' }
              ].map((item, idx) => (
                <div key={idx} className="text-center transform hover:scale-110 transition-all duration-300 cursor-pointer hover-lift">
                  <div className="text-3xl mb-2 animate-bounce inline-block">{item.icon}</div>
                  <div className="font-semibold">{item.title}</div>
                  <div className="text-indigo-100">{item.info}</div>
                </div>
              ))}
            </div>
            
            <form className="max-w-md mx-auto">
              <input 
                type="text" 
                placeholder="Your Name" 
                className="w-full px-4 py-3 rounded-lg mb-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300 hover:scale-105 focus:scale-105"
              />
              <input 
                type="email" 
                placeholder="Your Email" 
                className="w-full px-4 py-3 rounded-lg mb-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300 hover:scale-105 focus:scale-105"
              />
              <textarea 
                placeholder="Your Message" 
                rows="4"
                className="w-full px-4 py-3 rounded-lg mb-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300 hover:scale-105 focus:scale-105"
              ></textarea>
              <button className="w-full bg-white text-indigo-600 font-semibold py-3 rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 hover:-translate-y-1 hover:animate-shake">
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="py-16 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute w-64 h-64 bg-indigo-500/20 rounded-full -top-32 -left-32 animate-spin-slow"></div>
          <div className="absolute w-64 h-64 bg-purple-500/20 rounded-full -bottom-32 -right-32 animate-spin-slow"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <h3 className="text-2xl font-bold mb-3 animate-bounce">📧 Subscribe to Newsletter 📧</h3>
          <p className="text-gray-400 mb-6 animate-pulse-slow">Get updates about our latest projects and offers</p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300 hover:scale-105 focus:scale-105"
              required
            />
            <button type="submit" className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 rounded-lg hover:shadow-2xl transition-all duration-300 font-semibold hover:scale-105 hover:-translate-y-1 animate-glow">
              Subscribe ✨
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 pt-12 pb-6 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="animate-fadeInUp">
              <h3 className="text-xl font-bold text-white mb-4 hover:text-indigo-400 transition-colors cursor-pointer hover-lift">DevLearn</h3>
              <p className="text-sm">We build modern and beautiful websites with the latest technologies.</p>
            </div>
            <div className="animate-fadeInUp delay-100">
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="hover:text-white transition-all duration-300 hover:translate-x-2 inline-block">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="animate-fadeInUp delay-200">
              <h4 className="font-semibold text-white mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                {['Web Development', 'Mobile Development', 'UI/UX Design', 'SEO Optimization'].map((service) => (
                  <li key={service} className="hover:text-white transition-colors duration-300 cursor-pointer hover:translate-x-1 inline-block">
                    {service}
                  </li>
                ))}
              </ul>
            </div>
            <div className="animate-fadeInUp delay-300">
              <h4 className="font-semibold text-white mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {['📘', '🐦', '📷', '🔗'].map((icon, idx) => (
                  <a key={idx} href="#" className="hover:text-white transition-all duration-300 text-2xl hover:scale-125 hover:-translate-y-1 inline-block hover:rotate-12">
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-sm animate-pulse-slow">
            © 2026 DevLearn. All rights reserved. ✨ Made with ❤️
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;