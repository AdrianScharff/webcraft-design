import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Mail, Phone, User, Building } from 'lucide-react';

const CTA = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (isSubmitted) {
    return (
      <section className="py-24 bg-black border-t border-white/10">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <CheckCircle className="w-16 h-16 text-white mx-auto mb-8" />
            <h2 className="text-4xl font-mono font-light text-white mb-6 tracking-wider uppercase">
              MESSAGE SENT
            </h2>
            <p className="text-lg text-white/70 font-mono">
              {'>'} We'll get back to you within 24 hours with a custom proposal.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-black border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - CTA Content */}
            <div>
              <h2 className="text-4xl md:text-5xl font-mono font-light text-white mb-8 leading-tight tracking-wider">
                READY TO
                <span className="block">TRANSFORM YOUR</span>
                <span className="block text-white/60">ONLINE PRESENCE?</span>
              </h2>
              
              <p className="text-lg text-white/70 mb-12 font-mono leading-relaxed">
                {'>'} Join 150+ successful businesses who've increased their revenue with our websites.
              </p>

              {/* Benefits List */}
              <ul className="space-y-6 mb-12">
                {[
                  "Custom design tailored to your brand",
                  "Mobile-optimized and lightning fast",
                  "SEO ready to get found online",
                  "Ongoing support and maintenance"
                ].map((benefit, index) => (
                  <li key={index} className="flex items-center text-white/70 font-mono text-sm">
                    <div className="w-1 h-1 bg-white mr-6 flex-shrink-0"></div>
                    {benefit}
                  </li>
                ))}
              </ul>

              {/* Guarantee */}
              <div className="inline-flex items-center border border-white/20 px-6 py-3 text-white/70 font-mono text-xs tracking-widest uppercase">
                <CheckCircle className="w-4 h-4 mr-3" />
                30-DAY MONEY BACK GUARANTEE
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="relative">
              <div className="border border-white/20 p-10">
                <h3 className="text-2xl font-mono font-light text-white mb-8 tracking-wider uppercase">
                  GET YOUR FREE QUOTE
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      placeholder="YOUR NAME"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-0 py-4 bg-transparent border-0 border-b border-white/20 text-white placeholder-white/40 focus:border-white focus:outline-none transition-all duration-300 font-mono text-sm tracking-widest uppercase"
                    />
                  </div>

                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      placeholder="EMAIL ADDRESS"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-0 py-4 bg-transparent border-0 border-b border-white/20 text-white placeholder-white/40 focus:border-white focus:outline-none transition-all duration-300 font-mono text-sm tracking-widest uppercase"
                    />
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      name="company"
                      placeholder="COMPANY NAME"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-0 py-4 bg-transparent border-0 border-b border-white/20 text-white placeholder-white/40 focus:border-white focus:outline-none transition-all duration-300 font-mono text-sm tracking-widest uppercase"
                    />
                  </div>

                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="PHONE NUMBER"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-0 py-4 bg-transparent border-0 border-b border-white/20 text-white placeholder-white/40 focus:border-white focus:outline-none transition-all duration-300 font-mono text-sm tracking-widest uppercase"
                    />
                  </div>

                  <textarea
                    name="message"
                    placeholder="TELL US ABOUT YOUR PROJECT..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-0 py-4 bg-transparent border-0 border-b border-white/20 text-white placeholder-white/40 focus:border-white focus:outline-none transition-all duration-300 resize-none font-mono text-sm tracking-widest uppercase"
                  ></textarea>

                  <button
                    type="submit"
                    className="group w-full bg-white text-black py-4 px-8 font-mono font-medium text-sm tracking-widest uppercase hover:bg-white/90 transition-all duration-300 flex items-center justify-center gap-3 mt-8"
                  >
                    GET MY FREE QUOTE
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>

                <p className="text-center text-white/40 text-xs font-mono mt-6 tracking-widest uppercase">
                  NO SPAM. YOUR INFORMATION IS SAFE.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;