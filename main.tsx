import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  bakeryItems, 
  tapBeers, 
  cafeItems 
} from '../data/menus';
import { BakeryItem, TapBeer, CafeItem } from '../types';
import { 
  Flame, 
  Sparkles, 
  ShoppingBag, 
  ChevronRight, 
  Check, 
  RotateCcw, 
  Info, 
  Clock, 
  Coffee, 
  Pizza, 
  Beer,
  Award,
  Heart,
  Droplet
} from 'lucide-react';

const bakeryCounterImage = '/src/assets/images/bakery_display_counter_1781260041978.jpg';
const sourdoughImage = '/src/assets/images/artisan_sourdough_bread_1781258972910.jpg';
const beerTapImage = '/src/assets/images/lark_hill_brewery_beer_1781258986417.jpg';

const hotspots = [
  { id: 'b1', top: '56%', left: '50%', label: 'Matcha Strawberry Crowns' },
  { id: 'b2', top: '70%', left: '33%', label: 'Glazed Bundt Cakes' },
  { id: 'b3', top: '74%', left: '68%', label: 'Berry Custard Danishes' },
  { id: 'b4', top: '65%', left: '15%', label: 'Chocolate Fudge Slabs' },
  { id: 'b5', top: '74%', left: '86%', label: 'Apricot Almond Tartlets' },
  { id: 'b6', top: '44%', left: '26%', label: 'Rainbow Smarties Cookies' }
];

export default function MenuAndBakery() {
  const [activeTab, setActiveTab] = useState<'bakery' | 'brewery' | 'cafe'>('bakery');
  const [menuFilters, setMenuFilters] = useState<{ vegan: boolean; gf: boolean }>({ vegan: false, gf: false });
  const [hoveredHotspot, setHoveredHotspot] = useState<string | null>(null);

  // Sourdough Reservation Simulation state
  const [selectedLoaf, setSelectedLoaf] = useState<BakeryItem | null>(bakeryItems[0]);
  const [reservationName, setReservationName] = useState('');
  const [reservationPickupTime, setReservationPickupTime] = useState('11:00');
  const [reservedCount, setReservedCount] = useState<number>(0);
  const [showReceipt, setShowReceipt] = useState(false);
  const [reservations, setReservations] = useState<Array<{ name: string; loaf: string; time: string; id: string }>>([]);

  // Beer Flight Simulator state
  const [beerFlight, setBeerFlight] = useState<TapBeer[]>([]);

  // Sourdough interactive timeline steps
  const fermentationTimeline = [
    { title: "Levain Build", duration: "4 Hours", desc: "Wild Salford sourdough starter culture is activated with organic stoneground rye flour." },
    { title: "Autolyse", duration: "1 Hour", desc: "Flour and mineral water rest together to develop extensibility before mixing salt." },
    { title: "Bulk Fermentation", duration: "5 Hours", desc: "The dough is folded and nurtured as natural wild yeasts convert sugars slowly." },
    { title: "Cold Retardation", duration: "24 Hours", desc: "Dough rests in a chilled room at 4°C, locking in a lactic, deliciously rich sour profile." },
    { title: "Oven Hearth Bake", duration: "45 Mins", desc: "Our double hearth deck oven gives each pastry a superb, caramelized rise." }
  ];

  // Bakery action
  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reservationName || !selectedLoaf) return;
    const newReservation = {
      id: Math.random().toString(),
      name: reservationName,
      loaf: selectedLoaf.name,
      time: reservationPickupTime
    };
    setReservations([newReservation, ...reservations]);
    setReservedCount(prev => prev + 1);
    setShowReceipt(true);
    setReservationName('');
  };

  // Add beer to flight
  const toggleBeerInFlight = (beer: TapBeer) => {
    if (beerFlight.includes(beer)) {
      setBeerFlight(beerFlight.filter(b => b.id !== beer.id));
    } else {
      if (beerFlight.length >= 3) {
        return;
      }
      setBeerFlight([...beerFlight, beer]);
    }
  };

  return (
    <div id="menu-bakery-explorer" className="space-y-12">
      {/* Tab bar header */}
      <div className="flex flex-col items-center space-y-4">
        <span className="bg-red-100 text-red-800 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider font-mono">
          Explore Fresh Board
        </span>
        <h2 className="text-3xl sm:text-4xl font-sans font-bold text-stone-900 tracking-tight text-center">
          What's Fresh Today at the Station?
        </h2>
        
        {/* Navigation tabs */}
        <div className="inline-flex bg-stone-100 p-1.5 rounded-full border border-stone-200 shadow-sm max-w-full overflow-x-auto">
          <button
            id="tab-bakery"
            onClick={() => setActiveTab('bakery')}
            className={`flex items-center gap-2 py-2.5 px-6 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'bakery'
                ? 'bg-white text-red-600 shadow-sm border border-stone-100'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Pizza className="w-4 h-4" />
            <span>Artisan Bakery</span>
          </button>
          
          <button
            id="tab-brewery"
            onClick={() => setActiveTab('brewery')}
            className={`flex items-center gap-2 py-2.5 px-6 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'brewery'
                ? 'bg-white text-red-600 shadow-sm border border-stone-100'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Beer className="w-4 h-4" />
            <span>Lark Hill Taproom</span>
          </button>

          <button
            id="tab-cafe"
            onClick={() => setActiveTab('cafe')}
            className={`flex items-center gap-2 py-2.5 px-6 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'cafe'
                ? 'bg-white text-red-600 shadow-sm border border-stone-100'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Coffee className="w-4 h-4" />
            <span>Kitchen & Coffee</span>
          </button>
        </div>
      </div>

      {/* RENDER ACTIVE TAB */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side Info / Display (Tab-specific) */}
        <div className="lg:col-span-7 space-y-6">
          <AnimatePresence mode="wait">
            
            {/* BAKERY VIEW */}
            {activeTab === 'bakery' && (
              <motion.div
                key="bakery-list"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center bg-amber-50/40 p-4 rounded-2xl border border-amber-200/50 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-650">
                      <Flame className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-stone-900 text-sm">Cabinet Display Key</h3>
                      <p className="text-xs text-stone-500 font-light">Interact with the tags in the photo or tap below to select</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono px-2 py-1 bg-amber-100 text-amber-800 rounded-md font-bold">Cabinet Match</span>
                </div>

                <div className="space-y-3.5">
                  {bakeryItems.map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => setSelectedLoaf(item)}
                      className={`flex gap-4 items-start cursor-pointer rounded-2xl p-4 border transition-all ${
                        selectedLoaf?.id === item.id 
                          ? 'bg-amber-50/45 border-amber-300 ring-1 ring-amber-300 shadow-md translate-x-1' 
                          : 'bg-white border-stone-200 hover:border-amber-200 hover:bg-stone-50/50'
                      }`}
                    >
                      {/* Visual Identification block corresponding to hotspot map */}
                      <div className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center font-mono text-xs font-bold shrink-0 border transition-colors ${
                        selectedLoaf?.id === item.id 
                          ? 'bg-red-650 text-white border-red-550 shadow-sm'
                          : 'bg-stone-100 text-stone-600 border-stone-200'
                      }`}>
                        <span className="text-[9px] font-light leading-none text-opacity-80">TAG</span>
                        <span className="font-extrabold text-sm leading-none">{item.id.toUpperCase()}</span>
                      </div>

                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-display font-medium text-stone-900 text-base">{item.name}</h4>
                          <span className={`text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full ${
                            item.status === 'Freshly Baked' ? 'bg-emerald-100 text-emerald-800' :
                            item.status === 'Selling Fast' ? 'bg-amber-100 text-amber-800' : 'bg-stone-100 text-stone-500'
                          }`}>
                            {item.status}
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 leading-relaxed font-light">{item.description}</p>
                        
                        <div className="flex items-center gap-2 pt-1">
                          <span className="text-[11px] font-mono text-stone-400">Baked fresh today • {item.bakedAt} AM</span>
                          <span className="text-stone-300">•</span>
                          <div className="flex gap-1.5">
                            {item.isVegan && <span className="text-[9px] text-emerald-700 bg-emerald-50 border border-emerald-150 px-1.5 py-0.2 rounded font-mono">Vegan</span>}
                            {item.isGlutenFree && <span className="text-[9px] text-teal-700 bg-teal-50 border border-teal-150 px-1.5 py-0.2 rounded font-mono">GF Option</span>}
                            {item.allergens.includes('Nuts') && <span className="text-[9px] text-amber-800 bg-amber-50 border border-amber-200 px-1.5 py-0.2 rounded font-mono">Contains Nuts</span>}
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono font-bold text-stone-900 text-base">£{item.price.toFixed(2)}</p>
                        <span className="text-[10px] text-red-500 hover:underline">Select item</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Sourdough Interactive Timeline */}
                {selectedLoaf && (
                  <div className="bg-stone-950 text-stone-100 p-6 rounded-2xl border border-stone-850 space-y-4 shadow-xl">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="text-[10px] text-red-500 font-mono tracking-widest uppercase">ARTISAN TRANSPARENCY</span>
                        <h4 className="text-lg font-bold text-white flex items-center gap-1">
                          <span>Timeline of Your {selectedLoaf.name}</span>
                        </h4>
                      </div>
                      <div className="text-right font-mono text-xs text-stone-400">
                        <p className="font-bold text-white">36 hours</p>
                        <p>Total ferment</p>
                      </div>
                    </div>

                    <div className="relative pt-4 pl-4 border-l border-stone-800 space-y-6">
                      {fermentationTimeline.map((step, idx) => (
                        <div key={idx} className="relative">
                          <span className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full bg-red-500 border-4 border-stone-950 flex items-center justify-center shadow-lg" />
                          <div className="space-y-1 pl-2">
                            <div className="flex items-center gap-2">
                              <h5 className="font-mono font-bold text-sm text-stone-200">{step.title}</h5>
                              <span className="text-[10px] bg-stone-800 text-stone-400 px-2 py-0.5 rounded font-mono">{step.duration}</span>
                            </div>
                            <p className="text-xs text-stone-400 leading-relaxed font-light">{step.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* BREWERY VIEW */}
            {activeTab === 'brewery' && (
              <motion.div
                key="brewery-list"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center bg-stone-900 text-stone-100 p-4 rounded-2xl border border-stone-800 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-900/50 flex items-center justify-center text-amber-500">
                      <Beer className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">Lark Hill Brewery Taps</h3>
                      <p className="text-xs text-stone-400">Brewed on-site in small custom batches</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono px-2 py-1 bg-amber-500 text-stone-950 rounded font-bold">Zero Transport Carbon</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tapBeers.map((beer) => {
                    const isInFlight = beerFlight.some(b => b.id === beer.id);
                    return (
                      <div 
                        key={beer.id}
                        className={`bg-stone-50 p-4 rounded-xl border transition-all ${
                          isInFlight ? 'ring-2 ring-amber-500 border-transparent bg-amber-50/20' : 'border-stone-100 hover:bg-stone-100/50'
                        }`}
                      >
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <span className="text-[10px] text-stone-500 font-mono">{beer.style}</span>
                            <h4 className="font-bold text-stone-900 text-base">{beer.name}</h4>
                          </div>
                          <span className="font-mono bg-stone-900 text-stone-100 px-2 py-0.5 rounded text-xs font-bold">{beer.abv}%</span>
                        </div>

                        <p className="text-xs text-stone-600 mt-2 font-light leading-relaxed h-[60px] overflow-hidden line-clamp-3">
                          {beer.description}
                        </p>

                        <div className="flex flex-wrap gap-1 mt-2.5">
                          {beer.tasteNotes.map((note, nIdx) => (
                            <span key={nIdx} className="text-[9px] bg-stone-200 text-stone-700 rounded px-1.5 py-0.2 font-mono">
                              {note}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between border-t border-stone-200/50 mt-4 pt-3">
                          <p className="font-mono font-bold text-stone-900 text-sm">£{beer.pricePint.toFixed(2)}/pint</p>
                          
                          <button
                            onClick={() => toggleBeerInFlight(beer)}
                            className={`flex items-center gap-1.5 font-mono text-[11px] py-1 px-3 rounded-full cursor-pointer transition-all ${
                              isInFlight 
                                ? 'bg-amber-500 text-stone-950 font-bold' 
                                : 'bg-stone-900 hover:bg-stone-800 text-stone-100'
                            }`}
                          >
                            {isInFlight ? (
                              <>
                                <Check className="w-3 h-3 stroke-[3px]" />
                                In Flight
                              </>
                            ) : (
                              'Add to Flight'
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Custom Flight Planner Container */}
                <div className="bg-stone-950 text-white p-5 rounded-2xl border border-stone-850 shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-amber-500 font-mono uppercase tracking-widest">BEER EXPERIENCE DESIGNER</span>
                      <h4 className="font-sans font-bold text-base text-white">Create a Tasting Flight Board</h4>
                      <p className="text-xs text-stone-400">Select any 3 on-tap brews to compose a custom 1/3-pint sampler tray.</p>
                    </div>
                    <span className="h-9 w-9 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center font-bold font-mono text-xs text-amber-400">
                      {beerFlight.length}/3
                    </span>
                  </div>

                  {beerFlight.length === 0 ? (
                    <div className="border border-dashed border-stone-800 rounded-xl p-8 text-center text-stone-500 text-xs text-light">
                      <Beer className="w-8 h-8 text-stone-700 mx-auto mb-2" />
                      Select beers using "Add to Flight" above to construct your customizable sampler flight.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Vertical line structure or cards */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {beerFlight.map((beer, idx) => (
                          <div key={beer.id} className="bg-stone-900 p-3 rounded-xl border border-stone-800 relative space-y-1">
                            <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-stone-950 font-bold text-[9px] w-5 h-5 rounded-full flex items-center justify-center shadow-lg">
                              {idx + 1}
                            </span>
                            <p className="text-[10px] text-amber-400 font-mono font-bold leading-none">{beer.style}</p>
                            <h5 className="font-bold text-xs text-white leading-tight truncate">{beer.name}</h5>
                            <p className="text-[11px] text-stone-400 font-mono leading-none">{beer.abv}% ABV</p>
                            
                            <button 
                              onClick={() => toggleBeerInFlight(beer)}
                              className="text-[10px] text-stone-500 hover:text-red-400 pt-1 cursor-pointer underline hover:no-underline transition-colors block"
                            >
                              Remove glass
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* Radar profile simulation */}
                      <div className="bg-stone-900 border border-stone-850 p-3 rounded-xl text-xs space-y-2">
                        <p className="font-mono text-stone-400 text-[10px] uppercase">FLIGHT TASTE COGNITION PROFILE</p>
                        <div className="grid grid-cols-3 gap-2 font-mono text-[11px] text-stone-200">
                          <div>
                            <span className="text-stone-500 block">BITTERNESS:</span>
                            <span className="text-amber-400 font-bold">
                              {beerFlight.length === 1 ? 'Mild' : beerFlight.length === 2 ? 'Balanced' : 'High Pine Spectrum'}
                            </span>
                          </div>
                          <div>
                            <span className="text-stone-500 block">ABV FOCUS:</span>
                            <span className="text-amber-400 font-bold">
                              {(beerFlight.reduce((acc, current) => acc + current.abv, 0) / beerFlight.length).toFixed(1)}% Avg
                            </span>
                          </div>
                          <div>
                            <span className="text-stone-500 block">NOTES:</span>
                            <span className="text-amber-400 font-bold truncate block">
                              {beerFlight.map(b => b.tasteNotes[0]).join(', ')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* KITCHEN VIEW */}
            {activeTab === 'cafe' && (
              <motion.div
                key="cafe-list"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Diet togglers */}
                <div className="flex gap-2 items-center text-xs font-mono">
                  <span className="text-stone-500">Filters:</span>
                  <button
                    onClick={() => setMenuFilters(prev => ({ ...prev, vegan: !prev.vegan }))}
                    className={`px-3 py-1 rounded-full border cursor-pointer font-bold ${
                      menuFilters.vegan 
                        ? 'bg-emerald-950 text-emerald-200 border-emerald-800' 
                        : 'bg-stone-50 text-stone-600 border-stone-200'
                    }`}
                  >
                    Vegan Only
                  </button>
                  <button
                    onClick={() => setMenuFilters(prev => ({ ...prev, gf: !prev.gf }))}
                    className={`px-3 py-1 rounded-full border cursor-pointer font-bold ${
                      menuFilters.gf 
                        ? 'bg-teal-950 text-teal-200 border-teal-800' 
                        : 'bg-stone-50 text-stone-600 border-stone-200'
                    }`}
                  >
                    Gluten-Free Friendly
                  </button>
                </div>

                <div className="space-y-6">
                  {['Breakfast', 'Lunch', 'Specialty Coffee', 'Drinks'].map((category) => {
                    const items = cafeItems.filter(item => {
                      if (item.category !== category) return false;
                      if (menuFilters.vegan && !item.isVegan) return false;
                      // Simulating some items as GF
                      if (menuFilters.gf && item.name.includes("Sourdough")) return false; // Sourdough is gluten-heavy
                      return true;
                    });

                    if (items.length === 0) return null;

                    return (
                      <div key={category} className="space-y-3">
                        <h4 className="font-mono font-bold text-xs uppercase tracking-widest text-stone-400 border-b border-stone-105 pb-1">
                          {category}
                        </h4>

                        <div className="grid grid-cols-1 gap-4">
                          {items.map((item) => (
                            <div key={item.id} className="flex justify-between items-start gap-4">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <h5 className="font-bold text-stone-900 text-sm leading-none">{item.name}</h5>
                                  <div className="flex gap-1">
                                    {item.isVegan && <span className="text-[8px] bg-emerald-50 text-emerald-800 px-1 py-0.2 rounded font-mono font-bold">Vegan</span>}
                                    {item.isVegetarian && <span className="text-[8px] bg-amber-50 text-amber-800 px-1 py-0.2 rounded font-mono font-bold">Veg</span>}
                                  </div>
                                </div>
                                <p className="text-xs text-stone-500 font-light max-w-lg leading-relaxed">{item.description}</p>
                              </div>
                              <span className="font-mono font-bold text-stone-900 text-sm">£{item.price.toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100 flex items-start gap-3">
                  <Info className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                  <div className="text-xs text-stone-700 leading-normal">
                    <p className="font-bold text-stone-900 mb-0.5">Evening Food Board Development</p>
                    <p className="font-light">We are actively developing a seasonal evening menu featuring sourdough wood-fired pizzas and small fermented small-plates, designed to match our Lark Hill craft brewery calendar. Watch this space!</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side reservation / bakery image card (Highly Interactive Panel) */}
        <div id="reservation-card-panel" className="lg:col-span-12 xl:col-span-5 space-y-6">
          
          {/* Main Visual Image for context of bakery bread vs beer */}
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border-2 border-stone-850 bg-stone-950 shadow-2xl group">
            <img 
              src={activeTab === 'brewery' ? beerTapImage : activeTab === 'cafe' ? sourdoughImage : bakeryCounterImage} 
              alt={activeTab === 'brewery' ? "Lark Hill Craft Brew" : activeTab === 'cafe' ? "OFS Coffee Kitchen" : "Artisan Bakery Display Counter Cabinet"} 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-75 text-stone-300"
            />
            
            {/* Dark vignette to focus eyes */}
            <div className={`absolute inset-0 transition-opacity duration-300 ${activeTab === 'bakery' ? 'bg-stone-950/20' : 'bg-stone-950/45'}`} />
            
            {/* High fidelity vintage stamp marker */}
            <span className="absolute top-3 right-3 bg-stone-950/90 backdrop-blur-md text-[#d97706] text-[10px] font-mono tracking-widest px-2.5 py-1 rounded-md border border-amber-500/25 shadow-lg font-bold">
              {activeTab === 'brewery' ? "LARK HILL BEERS" : activeTab === 'cafe' ? "KITCHEN COUNTER" : "THE DISPLAY CABINET"}
            </span>

            {/* Interactive Hotspot Buttons for Bakery Counter layout */}
            {activeTab === 'bakery' && hotspots.map((spot) => {
              const isSelected = selectedLoaf?.id === spot.id;
              const isHovered = hoveredHotspot === spot.id;
              const bakeryItem = bakeryItems.find(item => item.id === spot.id);
              
              return (
                <button
                  key={spot.id}
                  id={`hotspot-${spot.id}`}
                  style={{ top: spot.top, left: spot.left }}
                  onMouseEnter={() => setHoveredHotspot(spot.id)}
                  onMouseLeave={() => setHoveredHotspot(null)}
                  onClick={() => {
                    if (bakeryItem) {
                      setSelectedLoaf(bakeryItem);
                    }
                  }}
                  className={`absolute w-7 h-7 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center font-mono text-[10px] font-bold border transition-all ${
                    isSelected
                      ? 'bg-red-650 text-white border-white scale-125 ring-4 ring-red-550/50 shadow-lg shadow-black z-30'
                      : isHovered
                        ? 'bg-amber-500 text-stone-950 border-white scale-110 shadow-md z-20'
                        : 'bg-stone-950/90 text-amber-500 border-amber-500/40 hover:bg-amber-500 hover:text-stone-950 hover:border-white z-10'
                  }`}
                >
                  <span className="relative flex h-full w-full items-center justify-center pointer-events-none">
                    {(isSelected || isHovered) && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                    )}
                    <span className="relative font-bold">
                      {spot.id.toUpperCase()}
                    </span>
                  </span>
                  
                  {/* Tooltip Overlay */}
                  {(isHovered || isSelected) && (
                    <span className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-stone-950/95 backdrop-blur-md text-stone-100 text-[11px] font-sans px-3 py-2 rounded-xl whitespace-nowrap shadow-2xl border border-stone-800 flex flex-col items-center gap-0.5 pointer-events-none z-50">
                      <span className="font-bold text-white">{bakeryItem?.name}</span>
                      <span className="text-[9px] text-amber-500 font-mono tracking-wide">£{bakeryItem?.price.toFixed(2)} • Tap to Select</span>
                    </span>
                  )}
                </button>
              );
            })}

            <div className="absolute bottom-4 left-4 text-white p-1 pointer-events-none drop-shadow-md">
              <p className="text-[10px] font-mono tracking-widest text-[#ef4444] uppercase font-black">PROUDLY HANDCRAFTED</p>
              <h4 className="font-display font-black text-lg tracking-tight leading-none text-white">
                {activeTab === 'brewery' ? 'Pure-Water Small Batches' : activeTab === 'cafe' ? 'Salford Sourced Ingredients' : 'As Pictured in our Cabinet'}
              </h4>
            </div>
          </div>

          {/* Interactive Loaf Reservation Application (Eco Impact reducing waste) */}
          <div className="bg-stone-50 rounded-2xl p-5 border border-stone-250/70 space-y-4">
            <div className="space-y-1">
              <h4 className="font-display font-bold text-stone-900 text-base flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4 text-red-650" />
                Cabinet Pre-order & Reserve
              </h4>
              <p className="text-xs text-stone-500 leading-normal font-light">
                Secure your favorite artisan pastry directly from the cabinet for local pickup. Helps us measure daily demand, cutting bakehouse surplus to absolute zero!
              </p>
            </div>

            <form onSubmit={handleReserve} className="space-y-3">
              <div>
                <label className="block text-[11px] text-stone-600 font-mono mb-1">1. Selected Cabinet Pastry</label>
                <select
                  value={selectedLoaf?.id || ''}
                  onChange={(e) => setSelectedLoaf(bakeryItems.find(item => item.id === e.target.value) || null)}
                  className="w-full bg-white border border-stone-250 rounded-xl py-2 px-3 text-xs text-stone-800 outline-none focus:ring-1 focus:ring-red-650"
                >
                  {bakeryItems.map(item => (
                    <option key={item.id} value={item.id} disabled={item.status === 'Sold Out'}>
                      {item.name} (£{item.price.toFixed(2)}) — {item.status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-stone-600 font-mono mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sam"
                    value={reservationName}
                    onChange={(e) => setReservationName(e.target.value)}
                    className="w-full bg-white border border-stone-250 rounded-xl py-2 px-3 text-xs text-stone-800 outline-none focus:ring-1 focus:ring-red-650"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-stone-600 font-mono mb-1">Est. Pickup Time</label>
                  <select
                    value={reservationPickupTime}
                    onChange={(e) => setReservationPickupTime(e.target.value)}
                    className="w-full bg-white border border-stone-250 rounded-xl py-2 px-3 text-xs text-stone-800 outline-none focus:ring-1 focus:ring-red-650"
                  >
                    <option value="09:00">9:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="15:00">3:00 PM</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-red-650 hover:bg-red-750 text-white text-xs font-mono py-2.5 px-4 rounded-xl cursor-pointer transition-colors shadow-sm font-bold flex items-center justify-center gap-1.5"
              >
                <span>Generate Cabinet Hold Slip</span>
              </button>
            </form>

            <AnimatePresence>
              {showReceipt && selectedLoaf && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="bg-white border-2 border-red-200 p-4 rounded-xl space-y-3 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-red-50 rounded-bl-full flex items-center justify-center text-red-600">
                    <Check className="w-5 h-5 translate-x-2 -translate-y-2" />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] bg-red-50 text-red-600 px-2 py-0.5 rounded font-mono font-bold tracking-wider">HOLD RESERVED</span>
                    <h5 className="font-mono font-bold text-xs text-stone-800">Station Cabinet Voucher</h5>
                  </div>

                  <div className="text-[11px] font-mono text-stone-600 space-y-1 bg-stone-50 p-2.5 rounded-lg border border-stone-100">
                    <div className="flex justify-between">
                      <span>Pastry Item:</span>
                      <span className="text-stone-900 font-bold">{selectedLoaf.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Amount:</span>
                      <span className="text-stone-900 font-bold">1 Cabinet Piece</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Ref Name:</span>
                      <span className="text-stone-900 font-bold">{reservationPickupTime} Pickup</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cabinet Tag:</span>
                      <span className="text-[#b45309] font-bold">{selectedLoaf.id.toUpperCase()}</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-stone-400 font-light leading-snug">
                    *Present this code on your mobile in parent view to our baristas. We will pack your reserved cabinet pastry ready for your pickup!
                  </p>

                  <button
                    onClick={() => setShowReceipt(false)}
                    className="text-xs text-stone-500 hover:text-stone-700 cursor-pointer underline flex mx-auto justify-center mt-1"
                  >
                    Got it, clear slip
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Display list of active simulated vouchers if any persist in session */}
            {reservations.length > 0 && (
              <div className="pt-2 border-t border-stone-200">
                <p className="text-[10px] text-stone-500 font-mono mb-2">My Active Vouchers ({reservations.length})</p>
                <div className="space-y-1.5 max-h-24 overflow-y-auto">
                  {reservations.map((res) => (
                    <div key={res.id} className="flex justify-between items-center text-[10px] bg-white p-1.5 rounded border border-stone-100">
                      <div>
                        <span className="font-semibold text-stone-800">{res.name}</span>
                        <span className="text-stone-400 font-light"> holds </span>
                        <span className="font-medium text-stone-950 font-sans">{res.loaf}</span>
                      </div>
                      <span className="font-mono text-stone-500 text-[9px] bg-amber-50 text-amber-800 border border-amber-250 px-1 rounded">{res.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
