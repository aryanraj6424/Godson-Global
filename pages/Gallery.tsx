
import React from 'react';
import { Link } from 'react-router-dom';
import { Maximize2 } from 'lucide-react';

const Gallery: React.FC = () => {
  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?q=80&w=1200&auto=format&fit=crop",
      title: "Biofach India Exhibition",
      category: "Events"
    },
    {
      url: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=1200&auto=format&fit=crop",
      title: "International Trade Meet",
      category: "Global"
    },
    {
      url: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
      title: "APEDA Export Seminar",
      category: "Events"
    },
    {
      url: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1200&auto=format&fit=crop",
      title: "Corporate Networking",
      category: "Team"
    },
    {
      url: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1200&auto=format&fit=crop",
      title: "Product Showcase",
      category: "Products"
    },
    {
      url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1200&auto=format&fit=crop",
      title: "New Zealand Business Expo",
      category: "Global"
    },
    {
      url: "https://images.unsplash.com/photo-1560523160-754a9e25c68f?q=80&w=1200&auto=format&fit=crop",
      title: "Warehouse Inspection",
      category: "Operations"
    },
    {
      url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
      title: "Client Visit 2024",
      category: "Clients"
    },
    {
      url: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop",
      title: "Management Strategy Meet",
      category: "Leadership"
    },
    {
      url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
      title: "Strategic Partnerships",
      category: "Team"
    },
    {
      url: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1200&auto=format&fit=crop",
      title: "Global Operations Hub",
      category: "Infrastructure"
    },
    {
      url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop",
      title: "Innovation Workshop",
      category: "Research"
    },
    {
      url: "https://images.unsplash.com/photo-1454165833767-027ffea9e77b?q=80&w=1200&auto=format&fit=crop",
      title: "Quality Assurance Center",
      category: "Standards"
    }
  ];

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=2400&auto=format&fit=crop" 
            alt="Cargo Ship Header" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#050C1A]/80 backdrop-blur-[1px]"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h4 className="text-[#26BAA4] text-xs md:text-sm font-bold tracking-[0.6em] uppercase mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Godson Global
          </h4>
          <h1 className="text-6xl md:text-[90px] font-serif text-white tracking-tight mb-12 leading-none animate-in fade-in slide-in-from-bottom-8 duration-1000">
            GALLERY
          </h1>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <Link 
              to="/product/hygiene/baby-diaper" 
              className="bg-transparent text-white border-2 border-white/30 px-10 py-4 rounded-md font-bold uppercase tracking-widest text-[10px] hover:bg-white/10 hover:border-white transition-all w-full sm:w-auto"
            >
              Our Products
            </Link>
            <Link 
              to="/contact" 
              className="bg-transparent text-white border-2 border-white/30 px-10 py-4 rounded-md font-bold uppercase tracking-widest text-[10px] hover:bg-white/10 hover:border-white transition-all w-full sm:w-auto"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* 2. GALLERY GRID SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif text-[#050C1A] mb-6">Trade Shows & Global Events</h2>
            <div className="w-16 h-0.5 bg-[#26BAA4] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((img, i) => (
              <div key={i} className="group relative rounded-xl overflow-hidden shadow-lg aspect-[4/3] cursor-pointer">
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-8">
                   <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="text-[#26BAA4] text-[10px] font-bold uppercase tracking-[0.3em] mb-3 block">
                        {img.category}
                      </span>
                      <h3 className="text-white text-xl font-serif mb-6">{img.title}</h3>
                      <div className="flex items-center text-white/60 text-xs font-bold uppercase tracking-widest group/btn">
                        View Details <Maximize2 className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </div>
                   </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <button className="bg-[#050C1A] text-white px-12 py-5 rounded-md font-bold uppercase tracking-widest text-xs hover:bg-zinc-900 transition-all transform hover:scale-105 active:scale-95 shadow-xl">
              Load More Memories
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
