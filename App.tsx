/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, Phone, Instagram, MessageCircle, Clock } from 'lucide-react';
import { SilkBackground } from './components/SilkBackground';
import { ProductGrid, ProductModal, SizeGuide, Testimonials, Product } from './components/ShopSections';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream text-brand-dark selection:bg-brand-gold selection:text-white font-sans">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-brand-cream/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="font-serif text-2xl md:text-3xl font-bold tracking-wide text-brand-dark">
            MELUR <span className="text-brand-gold">&</span> MAS
          </a>
          
          <div className="hidden md:flex items-center gap-8 text-xs font-bold tracking-[0.15em] text-brand-dark/80">
            <a href="#about" onClick={scrollToSection('about')} className="hover:text-brand-gold transition-colors uppercase">About</a>
            <a href="#collections" onClick={scrollToSection('collections')} className="hover:text-brand-gold transition-colors uppercase">Collections</a>
            <a href="#size-guide" onClick={scrollToSection('size-guide')} className="hover:text-brand-gold transition-colors uppercase">Size Guide</a>
            <a href="#location" onClick={scrollToSection('location')} className="hover:text-brand-gold transition-colors uppercase">Visit Us</a>
            <a 
              href="https://wa.me/60123456789" 
              target="_blank" 
              rel="noreferrer"
              className="px-5 py-2 bg-brand-dark text-white rounded-sm hover:bg-brand-gold transition-colors"
            >
              CONTACT
            </a>
          </div>

          <button className="md:hidden text-brand-dark p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-brand-cream flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            <a href="#about" onClick={scrollToSection('about')} className="hover:text-brand-gold">About Us</a>
            <a href="#collections" onClick={scrollToSection('collections')} className="hover:text-brand-gold">Collections</a>
            <a href="#size-guide" onClick={scrollToSection('size-guide')} className="hover:text-brand-gold">Size Guide</a>
            <a href="#location" onClick={scrollToSection('location')} className="hover:text-brand-gold">Visit Boutique</a>
            <a href="https://wa.me/60123456789" className="text-brand-brown font-sans text-base">WhatsApp Us</a>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <SilkBackground />
        
        <div className="relative z-10 container mx-auto px-6 text-center pt-20">
          <div className="inline-block mb-6 px-4 py-1 border border-brand-gold text-brand-dark text-xs tracking-[0.3em] uppercase font-bold bg-white/40 backdrop-blur-sm rounded-sm animate-fade-in">
            Premium Modest Wear
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 text-brand-dark drop-shadow-sm animate-slide-up leading-tight">
            Elegant Fashion <br/>
            <span className="italic text-brand-gold">Inspired by Malaysia</span>
          </h1>
          <p className="max-w-xl mx-auto text-lg text-brand-dark/80 font-light leading-relaxed mb-12 animate-fade-in" style={{animationDelay: '0.3s'}}>
            Where style meets culture. Discover our exclusive collection of modern Baju Kurung, Kebaya, and Abayas tailored for you.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center animate-fade-in" style={{animationDelay: '0.5s'}}>
             <button onClick={scrollToSection('collections')} className="px-8 py-4 bg-brand-dark text-white text-sm font-bold tracking-widest hover:bg-brand-gold transition-colors shadow-lg">
                SHOP COLLECTION
             </button>
             <button onClick={scrollToSection('about')} className="px-8 py-4 bg-white text-brand-dark border border-brand-gold/30 text-sm font-bold tracking-widest hover:bg-brand-nude transition-colors shadow-sm">
                EXPLORE OUR STORY
             </button>
          </div>
        </div>
      </header>

      <main>
        {/* About Section */}
        <section id="about" className="py-24 bg-white">
          <div className="container mx-auto px-6 text-center max-w-4xl">
            <h2 className="font-serif text-4xl text-brand-dark mb-6">Modest, Modern, Made for You</h2>
            <div className="w-20 h-1 bg-brand-gold mx-auto mb-8"></div>
            <p className="text-lg text-brand-brown leading-relaxed mb-12">
              Established in the heart of Malaysia, <strong className="text-brand-dark">Melur & Mas</strong> celebrates the beauty of traditional wear fused with contemporary aesthetics. 
              We pride ourselves on using premium fabrics like <span className="italic">satin, chiffon, and crepe</span> to create pieces that are not only <span className="italic">cantik</span> (beautiful) but <span className="italic">selesa</span> (comfortable).
              Every piece is tailored locally with intricate attention to detail.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-6 bg-brand-cream rounded-lg">
                <h3 className="font-serif text-xl mb-2">Local Tailoring</h3>
                <p className="text-sm text-brand-dark/70">Handcrafted by skilled Malaysian tailors.</p>
              </div>
              <div className="p-6 bg-brand-cream rounded-lg">
                <h3 className="font-serif text-xl mb-2">Premium Fabric</h3>
                <p className="text-sm text-brand-dark/70">Sourced for comfort in our tropical climate.</p>
              </div>
              <div className="p-6 bg-brand-cream rounded-lg">
                <h3 className="font-serif text-xl mb-2">Custom Fitting</h3>
                <p className="text-sm text-brand-dark/70">Made-to-measure services available.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Collections */}
        <section id="collections" className="py-24 bg-brand-cream border-t border-brand-nude">
           <div className="container mx-auto px-6">
             <div className="text-center mb-16">
               <span className="text-xs font-bold tracking-[0.2em] text-brand-gold uppercase">New Arrivals</span>
               <h2 className="font-serif text-4xl md:text-5xl mt-3 text-brand-dark">The Collection</h2>
             </div>
             
             <ProductGrid onProductClick={setSelectedProduct} />
           </div>
        </section>

        {/* Size Guide & Info */}
        <section id="size-guide" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <h2 className="font-serif text-3xl text-brand-dark mb-6">Find Your Perfect Fit</h2>
                        <p className="text-brand-brown mb-8 leading-relaxed">
                            We understand that fitting is everything. Refer to our standard size chart below. For bridal and custom orders, we recommend visiting our boutique for a measurement session.
                        </p>
                        <div className="mb-8">
                           <h4 className="font-bold text-brand-dark mb-2">Need a custom size?</h4>
                           <p className="text-sm text-brand-brown">We offer made-to-measure services for an additional fee. Perfect for weddings and engagement ceremonies.</p>
                        </div>
                        <a href="https://wa.me/60123456789" className="inline-flex items-center gap-2 px-6 py-3 border border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white transition-colors text-sm font-bold tracking-widest">
                            BOOK APPOINTMENT
                        </a>
                    </div>
                    <SizeGuide />
                </div>
            </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-brand-blush/20">
            <div className="container mx-auto px-6">
                <h2 className="font-serif text-3xl text-center text-brand-dark mb-16">Loved by Malaysians</h2>
                <Testimonials />
            </div>
        </section>

        {/* Location & Contact */}
        <section id="location" className="py-0 bg-brand-dark text-brand-cream flex flex-col md:flex-row">
            <div className="w-full md:w-1/2 min-h-[400px] bg-gray-200 relative grayscale">
                {/* Placeholder for Google Maps */}
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.146627203677!2d101.4833!3d3.0633!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc52f6b606135d%3A0x4028333521232!2sShah%20Alam%2C%20Selangor%2C%20Malaysia!5e0!3m2!1sen!2sus!4v1650000000000!5m2!1sen!2sus" 
                    width="100%" 
                    height="100%" 
                    style={{border:0}} 
                    loading="lazy"
                    className="absolute inset-0"
                ></iframe>
            </div>
            <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center">
                <h2 className="font-serif text-4xl mb-8 text-brand-gold">Visit Our Boutique</h2>
                
                <div className="space-y-8">
                    <div className="flex items-start gap-4">
                        <MapPin className="text-brand-gold shrink-0 mt-1" />
                        <div>
                            <h4 className="font-bold tracking-wider mb-1">SHAH ALAM</h4>
                            <p className="text-brand-cream/70 leading-relaxed">
                                23, Jalan Plumbum 7/A,<br/>
                                Seksyen 7, 40000 Shah Alam,<br/>
                                Selangor, Malaysia.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <Clock className="text-brand-gold shrink-0 mt-1" />
                        <div>
                            <h4 className="font-bold tracking-wider mb-1">OPENING HOURS</h4>
                            <p className="text-brand-cream/70">
                                Tuesday - Sunday: 10:00 AM - 8:00 PM<br/>
                                Closed on Mondays.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <Phone className="text-brand-gold shrink-0 mt-1" />
                        <div>
                            <h4 className="font-bold tracking-wider mb-1">CONTACT</h4>
                            <p className="text-brand-cream/70">
                                +60 12-345 6789<br/>
                                hello@melurandmas.com
                            </p>
                        </div>
                    </div>

                    <div className="pt-4 flex gap-4">
                        <a href="#" className="w-10 h-10 rounded-full border border-brand-gold text-brand-gold flex items-center justify-center hover:bg-brand-gold hover:text-brand-dark transition-colors"><Instagram size={18}/></a>
                        <a href="https://wa.me/60123456789" className="w-10 h-10 rounded-full border border-brand-gold text-brand-gold flex items-center justify-center hover:bg-brand-gold hover:text-brand-dark transition-colors"><MessageCircle size={18}/></a>
                    </div>
                </div>
            </div>
        </section>

      </main>

      <footer className="bg-brand-dark border-t border-brand-dark/50 text-brand-cream/40 py-12 text-center text-xs">
        <div className="container mx-auto px-6">
            <p className="mb-4 font-serif text-lg text-brand-cream/60">MELUR & MAS</p>
            <div className="flex justify-center gap-6 mb-8 font-bold tracking-widest uppercase">
                <a href="#" className="hover:text-brand-gold">Privacy Policy</a>
                <a href="#" className="hover:text-brand-gold">Terms of Service</a>
                <a href="#" className="hover:text-brand-gold">Shipping</a>
            </div>
            <p>&copy; 2024 Melur & Mas Boutique. All rights reserved.</p>
        </div>
      </footer>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  );
};

export default App;