import React from 'react';
import { Code, Smartphone, Search, BarChart3 } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "CUSTOM DEVELOPMENT",
      description: "Bespoke websites tailored to your brand and business needs.",
      features: ["React & Next.js", "Custom CMS", "API Integration", "Performance Optimized"]
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "MOBILE-FIRST DESIGN",
      description: "Responsive designs that work perfectly on every device.",
      features: ["Mobile Optimized", "Touch-Friendly UI", "Cross-Platform", "Progressive Web App"]
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: "SEO OPTIMIZATION",
      description: "Built-in SEO that helps your business get found online.",
      features: ["Technical SEO", "Content Strategy", "Local SEO", "Analytics Setup"]
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "GROWTH ANALYTICS",
      description: "Data-driven insights to improve performance continuously.",
      features: ["Conversion Tracking", "A/B Testing", "User Analytics", "Performance Reports"]
    }
  ];

  return (
    <section className="py-24 bg-black border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-mono font-light text-white mb-6 tracking-wider">
            OUR SERVICES
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto font-mono">
            {'>'} Everything you need for a powerful online presence.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group p-10 border border-white/10 hover:border-white/30 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="text-white mb-8 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-mono font-medium text-white mb-4 tracking-widest uppercase">
                {service.title}
              </h3>
              <p className="text-white/70 mb-8 font-mono leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-white/60 font-mono text-sm">
                    <div className="w-1 h-1 bg-white mr-4"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;