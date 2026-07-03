import React, { useState } from 'react';
import { Edit2, Save, X } from 'lucide-react';

export default function Store113() {
  const [editing, setEditing] = useState(null);
  const [content, setContent] = useState({
    brandName: '113',
    tagline: 'Streetwear Redefined',
    heroText: 'Premium hats, tees & more',
    aboutTitle: 'About 113',
    aboutText: 'Crafted with intention. Built for culture.',
    products: [
      { id: 1, name: 'Classic Snapback', price: '$35', desc: 'Edit this text' },
      { id: 2, name: 'Oversized Tee', price: '$45', desc: 'Edit this text' },
      { id: 3, name: 'Embroidered Cap', price: '$40', desc: 'Edit this text' },
      { id: 4, name: 'Vintage Hoodie', price: '$65', desc: 'Edit this text' },
    ]
  });

  const handleEdit = (field, value) => {
    setContent({...content, [field]: value});
    setEditing(null);
  };

  const handleProductEdit = (id, field, value) => {
    const updated = content.products.map(p => 
      p.id === id ? {...p, [field]: value} : p
    );
    setContent({...content, products: updated});
    setEditing(null);
  };

  const EditableText = ({ field, value, isTitle = false }) => (
    <div className="group inline-block relative">
      {editing === field ? (
        <input
          autoFocus
          defaultValue={value}
          onBlur={(e) => handleEdit(field, e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleEdit(field, e.target.value)}
          className="bg-white border-2 border-black px-2 py-1 text-sm"
        />
      ) : (
        <>
          <div 
            onClick={() => setEditing(field)}
            className={`cursor-pointer ${isTitle ? 'text-2xl font-bold' : 'text-base'}`}
          >
            {value}
          </div>
          <button
            onClick={() => setEditing(field)}
            className="opacity-0 group-hover:opacity-100 absolute -right-8 top-0 transition-opacity"
          >
            <Edit2 size={16} />
          </button>
        </>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Nav */}
      <nav className="border-b border-black px-8 py-4 flex justify-between items-center sticky top-0 bg-white">
        <EditableText field="brandName" value={content.brandName} isTitle />
        <div className="flex gap-8 text-sm">
          <button className="hover:underline">Shop</button>
          <button className="hover:underline">About</button>
          <button className="hover:underline">Contact</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex flex-col justify-center items-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)'}}></div>
        <div className="relative z-10 text-center">
          <p className="text-lg mb-4 opacity-80">
            <EditableText field="tagline" value={content.tagline} />
          </p>
          <h1 className="text-7xl font-black mb-6 leading-tight">
            <EditableText field="heroText" value={content.heroText} isTitle />
          </h1>
          <button className="mt-8 border-2 border-white text-white px-8 py-3 font-bold hover:bg-white hover:text-black transition">
            Shop Now
          </button>
        </div>
      </section>

      {/* Products */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-16">Featured Collection</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.products.map((product) => (
            <div key={product.id} className="border border-gray-300 p-6 group hover:shadow-lg transition">
              <div className="h-48 bg-gray-200 mb-4 flex items-center justify-center">
                <span className="text-gray-400">Image</span>
              </div>
              <h3 className="font-bold text-lg mb-2">
                {editing === `product-name-${product.id}` ? (
                  <input
                    autoFocus
                    defaultValue={product.name}
                    onBlur={(e) => handleProductEdit(product.id, 'name', e.target.value)}
                    className="border border-black w-full px-2 py-1"
                  />
                ) : (
                  <span onClick={() => setEditing(`product-name-${product.id}`)} className="cursor-pointer hover:underline">
                    {product.name}
                  </span>
                )}
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                {editing === `product-desc-${product.id}` ? (
                  <input
                    autoFocus
                    defaultValue={product.desc}
                    onBlur={(e) => handleProductEdit(product.id, 'desc', e.target.value)}
                    className="border border-black w-full px-2 py-1"
                  />
                ) : (
                  <span onClick={() => setEditing(`product-desc-${product.id}`)} className="cursor-pointer hover:underline">
                    {product.desc}
                  </span>
                )}
              </p>
              <div className="flex justify-between items-center">
                <span className="font-bold">
                  {editing === `product-price-${product.id}` ? (
                    <input
                      autoFocus
                      defaultValue={product.price}
                      onBlur={(e) => handleProductEdit(product.id, 'price', e.target.value)}
                      className="border border-black px-2 py-1 w-20"
                    />
                  ) : (
                    <span onClick={() => setEditing(`product-price-${product.id}`)} className="cursor-pointer hover:underline">
                      {product.price}
                    </span>
                  )}
                </span>
                <button className="text-sm border border-black px-4 py-1 hover:bg-black hover:text-white transition">
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="bg-black text-white py-24 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">
            <EditableText field="aboutTitle" value={content.aboutTitle} isTitle />
          </h2>
          <p className="text-lg opacity-80">
            <EditableText field="aboutText" value={content.aboutText} />
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-300 bg-gray-50 py-8 px-8 text-center text-sm text-gray-600">
        <p>© 2024 113. All rights reserved. • <a href="#" className="hover:underline">Instagram</a> • <a href="#" className="hover:underline">Twitter</a></p>
      </footer>
    </div>
  );
}