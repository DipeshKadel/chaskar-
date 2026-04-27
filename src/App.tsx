/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Home, Camera, User, Users, BookOpen, MessageSquare, Heart, Instagram, Facebook, Twitter, Linkedin, Youtube, ArrowRight, X } from 'lucide-react';
import { useState, useEffect } from 'react';

// --- Types ---

type Category = 'All' | 'Weddings' | 'Portraits' | 'Classics' | 'International';

interface PortfolioItem {
  id: string;
  title: string;
  category: Category;
  location: string;
  date: string;
  imageUrl: string;
}

// --- Data ---

const PORTFOLIO: PortfolioItem[] = [
  {
    id: '1',
    title: 'Aayush & Suman',
    category: 'Weddings',
    location: 'Mexico',
    date: 'NOV 2024',
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '2',
    title: 'Dhrisha & Arun',
    category: 'Weddings',
    location: 'Bodrum',
    date: 'JUN 2024',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '3',
    title: 'Mehak & Jay',
    category: 'Weddings',
    location: 'Marrakech',
    date: 'JUN 2024',
    imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '4',
    title: 'Elena & Mark',
    category: 'Portraits',
    location: 'Paris',
    date: 'SEP 2024',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '5',
    title: 'Modern Muse',
    category: 'Portraits',
    location: 'New York',
    date: 'OCT 2024',
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '6',
    title: 'Classic Love',
    category: 'Classics',
    location: 'London',
    date: 'DEC 2023',
    imageUrl: 'https://images.unsplash.com/photo-1519225495810-751233266ee7?auto=format&fit=crop&q=80&w=1200',
  },
];

// --- Components ---

const Sidebar = ({ activeSection, onNavigate }: { activeSection: string; onNavigate: (id: string) => void }) => {
  const menuItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'films', icon: Camera, label: 'Portfolios' },
    { id: 'about', icon: User, label: 'About' },
    { id: 'crew', icon: Users, label: 'The Team' },
    { id: 'blog', icon: BookOpen, label: 'Journal' },
    { id: 'contact', icon: MessageSquare, label: 'Contact' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-black text-white p-8 flex flex-col z-50">
      {/* Logo */}
      <div className="mb-12 cursor-pointer" onClick={() => onNavigate('home')}>
        <h1 className="text-3xl font-serif italic tracking-tighter leading-none">
          Chaskat<br />
          <span className="text-sm font-sans uppercase tracking-[0.3em] font-light">Photography</span>
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex items-center space-x-4 w-full group transition-colors ${
              activeSection === item.id ? 'text-white' : 'text-zinc-500 hover:text-white'
            }`}
          >
            <item.icon size={20} className="stroke-1" />
            <span className="text-sm font-medium tracking-wide">{item.label}</span>
            {activeSection === item.id && (
              <motion.div
                layoutId="active-nav"
                className="w-1 h-1 bg-white rounded-full ml-auto"
              />
            )}
          </button>
        ))}
      </nav>

      {/* Footer / CTA Section */}
      <div className="mt-auto space-y-6">
        <div className="bg-zinc-900/50 rounded-2xl p-6 border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/10 blur-3xl -mr-12 -mt-12 group-hover:bg-rose-500/20 transition-colors" />
          <p className="text-lg font-serif italic mb-4 leading-snug">
            We'd love to hear your story!
          </p>
          <button 
            onClick={() => onNavigate('contact')}
            className="w-full enquiry-button-gradient py-3.5 rounded-xl text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 group hover:scale-[1.02] active:scale-[0.98] transition-transform"
          >
            <span>Enquire</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        <div className="flex justify-center space-x-5 text-zinc-600">
          <Instagram size={16} className="hover:text-white cursor-pointer transition-colors" />
          <Facebook size={16} className="hover:text-white cursor-pointer transition-colors" />
          <Youtube size={16} className="hover:text-white cursor-pointer transition-colors" />
        </div>
      </div>
    </aside>
  );
};

const Gallery = () => {
  const [filter, setFilter] = useState<Category>('All');
  const categories: Category[] = ['All', 'Weddings', 'Portraits', 'Classics', 'International'];

  const filteredItems = filter === 'All' 
    ? PORTFOLIO 
    : PORTFOLIO.filter(item => item.category === filter);

  return (
    <section id="films" className="py-20 px-12 bg-white">
      <div className="flex justify-center space-x-4 mb-16 overflow-x-auto pb-4 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
              filter === cat 
                ? 'bg-rose-500 text-white shadow-lg shadow-rose-200' 
                : 'text-zinc-600 hover:bg-zinc-100 border border-zinc-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl cursor-pointer"
            >
              <img 
                src={item.imageUrl} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 p-8 text-white w-full">
                <div className="flex items-center space-x-2 text-[10px] tracking-[0.2em] font-medium uppercase mb-2 opacity-80">
                  <span>{item.date}</span>
                  <span className="w-4 h-[1px] bg-white opacity-50" />
                  <span>{item.location}</span>
                </div>
                <h3 className="text-2xl font-serif mb-1 group-hover:translate-x-2 transition-transform duration-500">
                  {item.title}
                </h3>
                <p className="text-xs uppercase tracking-widest font-light opacity-60">
                   A {item.category.slice(0, -1)} Film
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-20 flex justify-center">
        <button className="bg-black text-white px-8 py-4 rounded-full text-sm font-medium flex items-center space-x-2 hover:scale-105 transition-transform">
          <span>View More Stories</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex flex-col justify-center px-12 overflow-hidden bg-zinc-50">
      <div className="absolute top-12 right-12 flex space-x-4 text-[10px] tracking-widest font-medium text-zinc-400 uppercase">
        <span>Vogue</span>
        <span>/</span>
        <span>Harpers Bazaar</span>
        <span>/</span>
        <span>The Knot</span>
      </div>
      
      <div className="max-w-4xl pt-20">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-[0.4em] font-medium text-rose-500 mb-6"
        >
          Premier Luxury Photography
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-7xl md:text-8xl font-serif italic mb-8 leading-[1.1] tracking-tighter"
        >
          We capture the <br />
          <span className="text-rose-500">Soul</span> of the Moment.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-zinc-600 max-w-xl font-light leading-relaxed mb-12"
        >
          Award-winning storytellers specializing in cinematic wedding experiences and evocative portraiture. Based in Mumbai, traveling the world for love.
        </motion.p>

        <div className="flex items-center space-x-8">
           <div className="relative group cursor-pointer">
              <div className="absolute -inset-4 bg-rose-100 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500" />
              <div className="relative flex items-center space-x-3">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white">
                  <ArrowRight size={20} />
                </div>
                <span className="font-medium tracking-wide">Work with us</span>
              </div>
           </div>
        </div>
      </div>

      {/* Floating Elements (Visual Decoration) */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 right-20 w-80 aspect-[16/9] bg-zinc-200 rounded-2xl overflow-hidden shadow-2xl z-10 hidden lg:block"
      >
        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Portrait" />
      </motion.div>
    </section>
  );
};

const SectionHeading = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="text-center mb-20">
    <p className="text-[10px] tracking-[0.4em] font-medium text-zinc-400 uppercase mb-4">{subtitle}</p>
    <h2 className="text-5xl font-serif italic tracking-tighter">{title}</h2>
    <div className="mt-8 flex justify-center">
      <div className="w-px h-16 bg-gradient-to-b from-rose-500 to-transparent" />
    </div>
  </div>
);

const About = () => (
  <section id="about" className="py-24 px-12 bg-white">
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      <div className="relative">
        <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800" alt="Lead Photographer" className="w-full h-full object-cover" />
        </div>
        <div className="absolute -bottom-10 -right-10 w-64 aspect-square bg-rose-500 rounded-full flex items-center justify-center p-8 text-white z-0 hidden md:flex">
          <p className="text-center font-serif italic text-xl leading-relaxed">
            "We don't take pictures, we create memories of the soul."
          </p>
        </div>
      </div>
      <div>
        <p className="text-xs tracking-[0.4em] font-medium text-rose-500 uppercase mb-6">Our Story</p>
        <h2 className="text-5xl font-serif mb-8 leading-tight italic">Founded on the belief that every love story is a masterpiece.</h2>
        <div className="space-y-6 text-zinc-600 leading-relaxed font-light text-lg">
          <p>
            Chaskat Photography began as a small boutique studio in the heart of the city with a single camera and a grand vision: to redefine how wedding moments are captured.
          </p>
          <p>
            Today, we are a collective of specialized artists, each bringing a unique editorial perspective to your most precious days. We focus on the unscripted – the tears, the laughter, and the subtle glances that tell the real story.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-8">
          <div>
            <p className="text-3xl font-serif mb-1">10+</p>
            <p className="text-[10px] uppercase tracking-widest text-zinc-400">Years Experience</p>
          </div>
          <div>
            <p className="text-3xl font-serif mb-1">500+</p>
            <p className="text-[10px] uppercase tracking-widest text-zinc-400">Weddings Shot</p>
          </div>
          <div>
            <p className="text-3xl font-serif mb-1">15</p>
            <p className="text-[10px] uppercase tracking-widest text-zinc-400">Awards Won</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer id="contact" className="bg-black text-white py-20 px-12 rounded-t-[3rem]">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20">
        <div>
          <h2 className="text-6xl font-serif italic mb-12">Let's write your <br /> next chapter.</h2>
          <div className="space-y-8">
            <div className="flex items-center space-x-6">
              <div className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400">
                <MessageSquare size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Email</p>
                <p className="text-lg">hello@chaskatphoto.com</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400">
                <Instagram size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Instagram</p>
                <p className="text-lg">@chaskat_stories</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-zinc-900/50 p-12 rounded-3xl backdrop-blur-sm border border-white/5">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500">Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-rose-500 transition-colors" placeholder="Your full name" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500">Event Date</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-rose-500 transition-colors" placeholder="DD/MM/YYYY" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500">Message</label>
              <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-rose-500 transition-colors resize-none" placeholder="Tell us about your story..." />
            </div>
            <button className="w-full enquiry-button-gradient py-5 rounded-2xl text-white font-semibold flex items-center justify-center space-x-2">
              <span>Send Message</span>
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-zinc-600 text-xs">
        <p>&copy; 2024 Chaskat Photography Studio. All rights reserved.</p>
        <div className="flex space-x-8 mt-4 md:mt-0 uppercase tracking-widest font-medium">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'films', 'about', 'crew', 'blog', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Sidebar activeSection={activeSection} onNavigate={scrollToSection} />
      
      <main className="ml-64 relative">
        <Hero />
        
        <Gallery />
        
        <About />

        <section id="crew" className="bg-zinc-50 py-24 px-12 overflow-hidden">
          <SectionHeading title="The Visionaries" subtitle="Minds behind the lens" />
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            {[ 
              { name: 'Sameer Chaskat', role: 'Founder & Lead Photographer', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800' },
              { name: 'Ananya Roy', role: 'Creative Director', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=800' },
              { name: 'Vikram Singh', role: 'Head of Cinematography', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800' }
            ].map((crew, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 filter grayscale hover:grayscale-0 transition-all duration-700">
                  <img src={crew.img} alt={crew.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <h3 className="text-xl font-serif italic mb-1">{crew.name}</h3>
                <p className="text-[10px] uppercase tracking-widest text-zinc-500">{crew.role}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="blog" className="py-24 px-12 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-20">
              <div className="max-w-xl">
                <p className="text-[10px] tracking-[0.4em] font-medium text-rose-500 uppercase mb-4">Journal</p>
                <h2 className="text-5xl font-serif italic tracking-tighter">Stories worth telling, <br />moments worth sharing.</h2>
              </div>
              <button className="hidden md:flex items-center space-x-2 text-sm font-medium hover:text-rose-500 transition-colors uppercase tracking-widest pb-2 border-b border-black">
                <span>View all posts</span>
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="group cursor-pointer">
                <div className="aspect-video rounded-3xl overflow-hidden mb-8 shadow-xl">
                  <img src="https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=1200" alt="Blog" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex items-center space-x-3 text-[10px] uppercase tracking-[0.2em] font-medium text-zinc-400 mb-4">
                  <span>Photography</span>
                  <span className="w-1 h-1 rounded-full bg-zinc-300" />
                  <span>5 Min Read</span>
                </div>
                <h3 className="text-3xl font-serif italic mb-6 leading-tight group-hover:text-rose-500 transition-colors">Finding the perfect light: A guide to outdoor wedding portraits.</h3>
                <p className="text-zinc-600 font-light leading-relaxed mb-6">
                  Light is the brush with which we paint our stories. In this piece, we explore how to harness natural golden hour light for those ethereal, timeless shots you've always dreamed of...
                </p>
                <div className="flex items-center space-x-3 text-sm font-medium uppercase tracking-widest">
                  <span>Read Article</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              <div className="space-y-12">
                {[1, 2].map((_, i) => (
                  <div key={i} className="flex gap-8 group cursor-pointer">
                    <div className="w-1/3 aspect-square rounded-2xl overflow-hidden flex-shrink-0 shadow-lg">
                      <img src={`https://images.unsplash.com/photo-${i === 0 ? '1532712938310-34cb3982ef74' : '1519225495810-751233266ee7'}?auto=format&fit=crop&q=80&w=400`} alt="Post" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.2em] font-medium text-zinc-400 mb-3">
                        <span>Journal</span>
                      </div>
                      <h3 className="text-xl font-serif italic leading-tight group-hover:text-rose-500 transition-colors mb-4">
                        {i === 0 ? 'Top 10 International locations for a destination wedding in 2025.' : 'How we captured the viral celeb wedding of the season.'}
                      </h3>
                      <div className="flex items-center space-x-2 text-xs font-medium uppercase tracking-[0.1em]">
                        <span>Read More</span>
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>

      {/* Floating Action Button (Mobile Only) */}
      <div className="fixed bottom-8 right-8 lg:hidden z-50">
        <button 
          onClick={() => scrollToSection('contact')}
          className="w-14 h-14 enquiry-button-gradient rounded-full shadow-2xl flex items-center justify-center text-white"
        >
          <MessageSquare size={24} />
        </button>
      </div>
    </div>
  );
}
