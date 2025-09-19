import React from 'react';
import { ExternalLink, TrendingUp } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: "TECHSTART SOLUTIONS",
      category: "SAAS PLATFORM",
      image: "https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg",
      results: "+284% CONVERSIONS",
      description: "Modern B2B platform with integrated CRM and analytics dashboard.",
    },
    {
      title: "URBAN FITNESS CO.",
      category: "E-COMMERCE",
      image: "https://images.pexels.com/photos/669584/pexels-photo-669584.jpeg",
      results: "5.2X REVENUE GROWTH",
      description: "High-converting fitness equipment store with membership portal.",
    },
    {
      title: "DESIGN STUDIOS PRO",
      category: "CREATIVE AGENCY",
      image: "https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg",
      results: "+450% MORE LEADS",
      description: "Portfolio showcase with client management and booking system.",
    }
  ];

  return (
    <section className="py-24 bg-black border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-mono font-light text-white mb-6 tracking-wider">
            SUCCESS STORIES
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto font-mono">
            {'>'} Real results from real businesses.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group border border-white/10 hover:border-white/30 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-black/40"></div>
                
                {/* Results Badge */}
                <div className="absolute top-4 right-4 bg-white text-black px-3 py-1 text-xs font-mono font-medium tracking-wider">
                  {project.results}
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="text-white/50 text-xs font-mono font-medium mb-3 tracking-widest uppercase">
                  {project.category}
                </div>
                <h3 className="text-lg font-mono font-medium text-white mb-4 tracking-wider uppercase">
                  {project.title}
                </h3>
                <p className="text-white/70 mb-6 font-mono text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <button className="group/btn flex items-center gap-2 text-white/70 hover:text-white transition-colors font-mono text-xs tracking-widest uppercase">
                  [ VIEW CASE STUDY ]
                  <ExternalLink className="w-3 h-3 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-16">
          <button className="bg-white text-black px-8 py-4 font-mono font-medium text-sm tracking-widest uppercase hover:bg-white/90 transition-all duration-300">
            VIEW ALL PROJECTS
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;