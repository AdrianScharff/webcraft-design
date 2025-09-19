import React from 'react';
import { ArrowRight, Code2 } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
      
      {/* Floating geometric element */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -z-10">
        <div className="w-96 h-96 opacity-10 animate-float-slow">
          <div className="w-full h-full border border-white/20 transform rotate-45 animate-spin-very-slow"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 text-center z-10 max-w-5xl">
        {/* Minimalist logo */}
        <div className="mb-12 flex justify-center">
          <div className="relative">
            <div className="w-20 h-20 border-2 border-white/30 flex items-center justify-center">
              <Code2 className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-mono font-light text-white mb-8 leading-tight tracking-wider">
          WEBSITES
          <span className="block text-white/60 text-5xl md:text-7xl mt-2">
            THAT CONVERT
          </span>
        </h1>
        
        <div className="max-w-2xl mx-auto mb-12">
          <p className="text-lg md:text-xl text-white/70 font-mono leading-relaxed tracking-wide">
            {'>'} We build high-performance websites for ambitious businesses.
            <br />
            {'>'} Clean code. Fast loading. Maximum conversions.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <button className="group bg-white text-black px-8 py-4 font-mono font-medium text-sm tracking-widest uppercase transition-all duration-300 hover:bg-white/90 flex items-center gap-3">
            GET YOUR WEBSITE TODAY
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          
          <button className="group font-mono text-white/70 hover:text-white transition-colors duration-300 text-sm tracking-widest uppercase">
            [ VIEW PORTFOLIO ]
          </button>
        </div>

        {/* Minimal stats */}
        <div className="grid grid-cols-3 gap-12 max-w-2xl mx-auto border-t border-white/10 pt-12">
          <div className="text-center">
            <div className="text-3xl font-mono font-light text-white mb-2">150+</div>
            <div className="text-white/50 text-xs font-mono tracking-widest uppercase">WEBSITES</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-mono font-light text-white mb-2">3.2X</div>
            <div className="text-white/50 text-xs font-mono tracking-widest uppercase">CONVERSION</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-mono font-light text-white mb-2">48H</div>
            <div className="text-white/50 text-xs font-mono tracking-widest uppercase">DELIVERY</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;