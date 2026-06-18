import React, { useState, useEffect } from 'react';
import { Search, Filter, ShoppingCart, Tag, Package, ChevronDown, PlusCircle, Palette } from 'lucide-react';
import { ProductListing, UserRole } from '../types';

// Mock data now includes colors for Shop Owner items
const MOCK_PRODUCTS: ProductListing[] = [
  {
    id: '1',
    name: 'Industrial Generator 500kVA',
    category: 'Equipment',
    price: '$12,500',
    seller: 'Basra Heavy Machinery',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a783?q=80&w=800&auto=format&fit=crop',
    stock: 3
  },
  {
    id: '2',
    name: 'Summer Casual Shirt',
    category: 'Consumer Goods',
    price: '$25',
    seller: 'Baghdad Fashion (Shop)',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop',
    stock: 50,
    colors: ['#000000', '#ffffff', '#1e40af']
  },
  {
    id: '3',
    name: 'Safety Helmets & Vests (Bulk)',
    category: 'Supplies',
    price: '$850',
    seller: 'Safety First Iraq',
    image: 'https://images.unsplash.com/photo-1534398079543-7ae6d016b86a?q=80&w=800&auto=format&fit=crop',
    stock: 50
  },
  {
    id: '4',
    name: 'Dell Latitude Laptops',
    category: 'Electronics',
    price: '$1,200',
    seller: 'TechZone Erbil',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=800&auto=format&fit=crop',
    stock: 12
  },
  {
    id: '5',
    name: 'Reinforced Steel Beams',
    category: 'Raw Materials',
    price: '$750/ton',
    seller: 'Sumerian Steel',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=800&auto=format&fit=crop',
    stock: 200
  },
  {
    id: '6',
    name: 'Ceramic Vases',
    category: 'Consumer Goods',
    price: '$40',
    seller: 'Artisan Corner (Shop)',
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=800&auto=format&fit=crop',
    stock: 15,
    colors: ['#d97706', '#78350f']
  }
];

const CATEGORIES = ['All', 'Equipment', 'Electronics', 'Supplies', 'Raw Materials', 'Consumer Goods'];

interface MarketplaceProps {
  userRole?: UserRole; // Optional prop if we pass it down
}

const Marketplace: React.FC<MarketplaceProps> = ({ userRole }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showContent, setShowContent] = useState(false);

  // Determine if user can list items
  // Companies (Export/Import) and Shop Owners can list
  const canListItems = userRole === 'COMPANY' || userRole === 'SHOP_OWNER';

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const filtered = MOCK_PRODUCTS.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen overflow-x-hidden pt-20">
      
      {/* Cinematic Header with Floating Animation */}
      <div className="relative pt-12 pb-24 px-4 md:px-8 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[500px]">
        
        {/* Animated Background Items */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
          {/* Item 1: VR Headset (Left) */}
          <div className="absolute top-20 -left-10 md:left-[5%] w-48 h-48 md:w-64 md:h-64 z-0 opacity-0 animate-enter-left">
            <div className="w-full h-full animate-float-slow">
               <img 
                 src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=600&auto=format&fit=crop" 
                 alt="VR Headset" 
                 className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(34,211,238,0.3)] filter contrast-125"
               />
            </div>
          </div>

          {/* Item 2: Modern Chair (Right) */}
          <div className="absolute top-32 -right-10 md:right-[5%] w-40 h-60 md:w-56 md:h-80 z-0 opacity-0 animate-enter-right">
             <div className="w-full h-full animate-float">
               <img 
                 src="https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=600&auto=format&fit=crop" 
                 alt="Modern Chair" 
                 className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(236,72,153,0.3)]"
               />
             </div>
          </div>

          {/* Item 3: Smart Object / TV (Bottom Center) */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-20 w-64 h-48 md:w-96 md:h-72 z-0 opacity-0 animate-enter-bottom blur-[2px]">
             <div className="w-full h-full animate-float-delayed">
               <img 
                 src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=800&auto=format&fit=crop" 
                 alt="Smart Device" 
                 className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(59,130,246,0.3)]"
               />
             </div>
          </div>
        </div>

        <div className="relative z-10 text-center transition-all duration-1000 transform" 
             style={{ opacity: showContent ? 1 : 0, transform: showContent ? 'translateY(0)' : 'translateY(20px)' }}>
          <h2 className="text-6xl md:text-9xl font-black mb-4 brand-font text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-cyan-800 to-slate-900 dark:from-white dark:via-cyan-400 dark:to-white drop-shadow-sm tracking-tighter">
            MARKET
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-medium backdrop-blur-md bg-white/30 dark:bg-slate-900/30 py-4 px-8 rounded-2xl border border-white/20 dark:border-white/10 shadow-xl">
            From heavy machinery to retail goods.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className={`transition-all duration-1000 delay-500 px-4 md:px-8 max-w-7xl mx-auto pb-12 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        {/* Controls */}
        <div className="flex flex-col xl:flex-row justify-between items-end mb-8 gap-6 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl border border-slate-200 dark:border-slate-800 sticky top-20 z-20 shadow-lg">
           {/* Categories */}
          <div className="w-full xl:w-auto overflow-x-auto pb-2 xl:pb-0 scrollbar-hide">
             <div className="flex gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg whitespace-nowrap transition-all border ${
                      selectedCategory === cat
                        ? 'bg-slate-900 dark:bg-cyan-500 text-white border-slate-900 dark:border-cyan-500 shadow-md transform scale-105'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-cyan-500 dark:hover:border-cyan-400'
                    }`}
                  >
                    {selectedCategory === cat && <Tag size={14} />}
                    <span className="font-bold text-sm tracking-wide">{cat}</span>
                  </button>
                ))}
             </div>
          </div>
          
          {/* Actions */}
          <div className="flex gap-4 w-full xl:w-auto items-center">
            <div className="relative flex-1 xl:w-64 group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 group-focus-within:text-cyan-500 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 focus:border-cyan-500 rounded-lg py-3 pl-10 pr-4 outline-none text-slate-900 dark:text-white transition-all shadow-inner"
              />
            </div>
            
            {/* List Item Button for Shop Owners / Companies */}
            {canListItems && (
              <button className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white px-4 py-3 rounded-lg font-bold flex items-center gap-2 shadow-lg transition-transform hover:scale-105 whitespace-nowrap">
                <PlusCircle size={18} /> <span className="hidden md:inline">LIST ITEM</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <div key={product.id} className="group relative bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl dark:hover:shadow-[0_10px_40px_rgba(6,182,212,0.15)] flex flex-col">
              <div className="relative h-64 overflow-hidden bg-slate-100 dark:bg-slate-800 p-8 flex items-center justify-center">
                 <img src={product.image} alt={product.name} className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 group-hover:scale-110" />
                 
                 <div className="absolute top-3 right-3">
                   <span className="bg-white/90 dark:bg-black/60 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase text-slate-800 dark:text-white flex items-center gap-1 shadow-sm">
                     <Tag size={10} className="text-cyan-500" />
                     {product.category}
                   </span>
                 </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                   <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-2 leading-tight group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">{product.name}</h3>
                   <span className="text-lg font-black text-slate-900 dark:text-white whitespace-nowrap ml-2">{product.price}</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
                   <Package size={14} />
                   <span>{product.seller}</span>
                </div>

                {/* Color Swatches for Shop Items */}
                {product.colors && (
                  <div className="flex items-center gap-2 mb-4">
                    <Palette size={14} className="text-slate-400" />
                    <div className="flex gap-1">
                      {product.colors.map(c => (
                        <div key={c} className="w-4 h-4 rounded-full border border-slate-300 shadow-sm" style={{ backgroundColor: c }}></div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                  <button className="flex-1 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-cyan-50 text-white dark:text-black py-3 rounded-lg font-bold text-sm tracking-wide transition-colors flex items-center justify-center gap-2 shadow-lg">
                    <ShoppingCart size={16} /> ADD TO CART
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes enterLeft {
          0% { opacity: 0; transform: translateX(-150px) rotate(-15deg); }
          100% { opacity: 1; transform: translateX(0) rotate(0); }
        }
        @keyframes enterRight {
          0% { opacity: 0; transform: translateX(150px) rotate(15deg); }
          100% { opacity: 1; transform: translateX(0) rotate(0); }
        }
        @keyframes enterBottom {
          0% { opacity: 0; transform: translate(-50%, 150px); }
          100% { opacity: 1; transform: translate(-50%, 80px); }
        }
        
        .animate-enter-left { animation: enterLeft 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .animate-enter-right { animation: enterRight 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) 0.2s forwards; }
        .animate-enter-bottom { animation: enterBottom 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) 0.4s forwards; }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-slow { animation: float 8s ease-in-out infinite; }
        .animate-float-delayed { animation: float 7s ease-in-out infinite 1s; }
      `}</style>
    </div>
  );
};

export default Marketplace;