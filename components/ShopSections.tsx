/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { X, Ruler, Phone, ShoppingBag, Star, ArrowRight, MapPin, Clock, Instagram } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Types
export interface Product {
  id: string;
  name: string;
  price: string;
  category: string;
  image: string;
  description: string;
  fabric: string;
  sizes: string[];
  colors: string[];
}

const products: Product[] = [
  {
    id: '1',
    name: 'Melur Kurung Modern',
    price: 'RM 299.00',
    category: 'Baju Kurung',
    image: '/images/MelurKurungModern.png',
    description: 'Our signature Melur cutting brings a modern twist to the traditional Kurung. Features delicate lace embroidery at the hem and wrists. Designed for elegance and comfort during Hari Raya or formal events.',
    fabric: 'Premium Matte Satin & French Lace',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Dusty Pink', 'Cream', 'Sage Green']
  },
  {
    id: '2',
    name: 'Mas Ayu Kebaya',
    price: 'RM 359.00',
    category: 'Baju Kebaya',
    image: '/images/MasAyuKebaya.png',
    description: 'A classic silhouette that never goes out of style. The Mas Ayu Kebaya is tailored to accentuate femininity while maintaining modesty. Perfect for office wear or weddings.',
    fabric: 'Cotton Linen Blend (Breathable)',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Navy Blue', 'Maroon', 'Nude']
  },
  {
    id: '3',
    name: 'Nur Abaya Luxe',
    price: 'RM 189.00',
    category: 'Abaya & Jubah',
    image: '/images/NurAbayaLuxe.png',
    description: 'Minimalist luxury. The Nur Abaya flows beautifully with every step. Features minimalist flared sleeves and a lightweight feel suitable for the Malaysian climate.',
    fabric: 'High-grade Nida',
    sizes: ['Free Size (Fits S-XXL)'],
    colors: ['Black', 'Emerald', 'Champagne']
  },
  {
    id: '4',
    name: 'Cinta Bridal Set',
    price: 'RM 1,299.00',
    category: 'Bridal & Custom',
    image: '/images/CintaBridalSet.png',
    description: 'Exclusively made-to-measure. The Cinta set includes a full dress with a detachable train and custom beadwork. Book an appointment for fitting.',
    fabric: 'Duchess Satin & Organza',
    sizes: ['Custom Fit'],
    colors: ['Off-White', 'Pearl']
  },
  {
    id: '5',
    name: 'Santai Linen Set',
    price: 'RM 149.00',
    category: 'Casual Wear',
    image: '/images/SantaiLinenSet.png',
    description: 'Effortless chic for your daily errands. Loose modest top paired with palazzo pants. Comfortable, stylish, and opaque.',
    fabric: '100% Natural Linen',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Oatmeal', 'Terracotta', 'Olive']
  },
  {
    id: '6',
    name: 'Classic Shawl Series',
    price: 'RM 49.00',
    category: 'Accessories',
    image: '/images/ClassicShawlSeries.png',
    description: 'Long shawl with baby hem finishing. Easy to shape and drape. The perfect complement to your Melur & Mas outfit.',
    fabric: 'Heavy Chiffon',
    sizes: ['1.8m x 0.7m'],
    colors: ['Assorted Pastels']
  }
];

// --- PRODUCT GRID ---
export const ProductGrid: React.FC<{ onProductClick: (p: Product) => void }> = ({ onProductClick }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        <div 
          key={product.id} 
          className="group cursor-pointer bg-white rounded-sm shadow-sm hover:shadow-md transition-all duration-300 border border-brand-nude overflow-hidden"
          onClick={() => onProductClick(product)}
        >
          <div className="aspect-[3/4] overflow-hidden relative bg-brand-cream">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-white/90 backdrop-blur-sm">
              <span className="text-brand-dark text-sm font-medium uppercase tracking-wider flex items-center gap-2">
                View Details <ArrowRight size={14} />
              </span>
            </div>
          </div>
          <div className="p-6 text-center">
            <p className="text-brand-brown text-xs font-bold uppercase tracking-widest mb-2">{product.category}</p>
            <h3 className="font-serif text-xl text-brand-dark mb-2">{product.name}</h3>
            <p className="text-brand-gold font-medium">{product.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

// --- PRODUCT DETAIL MODAL ---
export const ProductModal: React.FC<{ product: Product; onClose: () => void }> = ({ product, onClose }) => {
  // Prepare WhatsApp Message
  const waMessage = encodeURIComponent(`Hi Melur & Mas, I am interested in the ${product.name} (${product.price}). Is it available in my size?`);
  const waLink = `https://wa.me/60123456789?text=${waMessage}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }} 
          animate={{ opacity: 1, scale: 1, y: 0 }} 
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg shadow-2xl flex flex-col md:flex-row overflow-hidden"
        >
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 z-10 p-2 bg-white/50 rounded-full hover:bg-white transition-colors text-brand-dark"
          >
            <X size={24} />
          </button>

          {/* Image Side */}
          <div className="w-full md:w-1/2 bg-brand-cream aspect-[3/4] md:aspect-auto">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>

          {/* Details Side */}
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-between">
            <div>
              <div className="text-brand-brown text-xs font-bold uppercase tracking-widest mb-2">{product.category}</div>
              <h2 className="font-serif text-3xl md:text-4xl text-brand-dark mb-4">{product.name}</h2>
              <p className="text-2xl text-brand-gold font-serif italic mb-6">{product.price}</p>
              
              <div className="space-y-6 text-brand-dark/80 leading-relaxed">
                <p>{product.description}</p>
                
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                    <ShoppingBag size={14}/> Fabric
                  </h4>
                  <p className="text-sm">{product.fabric}</p>
                </div>

                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider mb-2">Available Sizes</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(s => (
                      <span key={s} className="px-3 py-1 border border-brand-brown/30 text-sm text-brand-brown rounded-full">{s}</span>
                    ))}
                  </div>
                </div>

                <div>
                   <h4 className="font-bold text-sm uppercase tracking-wider mb-2">Colors</h4>
                   <div className="flex gap-2">
                      {product.colors.map(c => (
                        <div key={c} className="flex items-center gap-2">
                          <span className="w-4 h-4 rounded-full bg-brand-nude border border-gray-200 shadow-sm"></span>
                          <span className="text-sm">{c}</span>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
                <a 
                  href={waLink} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full py-4 bg-brand-dark text-white font-medium uppercase tracking-widest hover:bg-brand-gold transition-colors flex items-center justify-center gap-2"
                >
                  <Phone size={18} /> Order via WhatsApp
                </a>
                <div className="text-center">
                  <a href="#size-guide" onClick={onClose} className="text-xs text-brand-brown underline hover:text-brand-gold">View Size Guide</a>
                </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// --- SIZE GUIDE ---
export const SizeGuide: React.FC = () => {
  return (
    <div className="overflow-x-auto bg-brand-cream/50 p-8 rounded-lg border border-brand-nude">
      <h3 className="font-serif text-2xl mb-6 text-brand-dark flex items-center gap-3">
        <Ruler className="text-brand-gold"/> Size Measurement (cm)
      </h3>
      <table className="w-full text-sm text-left text-brand-dark">
        <thead className="text-xs text-brand-brown uppercase bg-brand-nude/50">
          <tr>
            <th className="px-6 py-3">Size</th>
            <th className="px-6 py-3">Shoulder</th>
            <th className="px-6 py-3">Bust</th>
            <th className="px-6 py-3">Waist</th>
            <th className="px-6 py-3">Hips</th>
            <th className="px-6 py-3">Length (Top)</th>
            <th className="px-6 py-3">Length (Skirt)</th>
          </tr>
        </thead>
        <tbody>
          {[
            {s: 'XS', sh: 34, b: 80, w: 64, h: 88, lt: 90, ls: 100},
            {s: 'S', sh: 36, b: 84, w: 68, h: 92, lt: 91, ls: 101},
            {s: 'M', sh: 38, b: 88, w: 72, h: 96, lt: 92, ls: 102},
            {s: 'L', sh: 40, b: 94, w: 78, h: 102, lt: 93, ls: 103},
            {s: 'XL', sh: 42, b: 100, w: 84, h: 108, lt: 94, ls: 103},
            {s: 'XXL', sh: 44, b: 106, w: 90, h: 114, lt: 94, ls: 103},
          ].map((row, i) => (
            <tr key={row.s} className={`border-b border-brand-nude ${i % 2 === 0 ? 'bg-white/50' : ''}`}>
              <td className="px-6 py-4 font-bold">{row.s}</td>
              <td className="px-6 py-4">{row.sh}</td>
              <td className="px-6 py-4">{row.b}</td>
              <td className="px-6 py-4">{row.w}</td>
              <td className="px-6 py-4">{row.h}</td>
              <td className="px-6 py-4">{row.lt}</td>
              <td className="px-6 py-4">{row.ls}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-brand-brown mt-4 italic">* Measurements may vary by +/- 1-2cm due to manufacturing processes.</p>
    </div>
  );
};

// --- TESTIMONIALS ---
export const Testimonials: React.FC = () => {
  const reviews = [
    {
      text: "Love the kurung! Sangat selesa and cutting cantik. Will definitely repeat order for Raya next year.",
      author: "Amina Z.",
      location: "Kuala Lumpur"
    },
    {
      text: "The material is premium quality. Sejuk je bila pakai (cooling to wear). Fast delivery too!",
      author: "Sarah L.",
      location: "Johor Bahru"
    },
    {
      text: "Custom made my engagement dress here. The beading details were exquisite. Thank you Melur & Mas!",
      author: "Nadia R.",
      location: "Shah Alam"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {reviews.map((review, i) => (
        <div key={i} className="bg-white p-8 rounded-lg shadow-sm border border-brand-nude relative">
           <div className="absolute -top-3 left-8 text-4xl text-brand-gold font-serif">"</div>
           <p className="text-brand-dark italic mb-6 leading-relaxed pt-4">{review.text}</p>
           <div className="flex items-center gap-2 mb-1">
             {[...Array(5)].map((_, j) => <Star key={j} size={14} className="fill-brand-gold text-brand-gold"/>)}
           </div>
           <h5 className="font-serif font-bold text-brand-dark">{review.author}</h5>
           <p className="text-xs text-brand-brown">{review.location}</p>
        </div>
      ))}
    </div>
  );
};