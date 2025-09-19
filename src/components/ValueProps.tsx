import React from 'react';
import { Zap, Target, TrendingUp, Shield } from 'lucide-react';

const ValueProps = () => {
  const values = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "LIGHTNING FAST",
      description: "Optimized for speed and performance. Your customers won't wait."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "CONVERSION FOCUSED",
      description: "Every element designed to turn visitors into customers."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "GROWTH READY",
      description: "Built to scale with your business from startup to enterprise."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "SECURE & RELIABLE",
      description: "Enterprise-grade security to protect your business data."
    }
  ];

  return (
    <section className="py-24 bg-black border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-mono font-light text-white mb-6 tracking-wider">
            WHY CHOOSE US
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto font-mono">
            {'>'} We don't just build websites. We craft digital experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {values.map((value, index) => (
            <div 
              key={index}
              className="group p-8 border border-white/10 hover:border-white/30 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                {value.icon}
              </div>
              <h3 className="text-sm font-mono font-medium text-white mb-4 tracking-widest uppercase">
                {value.title}
              </h3>
              <p className="text-white/60 font-mono text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;