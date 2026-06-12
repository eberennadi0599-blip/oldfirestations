import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, MapPin, Beer, Flame, Activity, Dog, ArrowRight, Sparkles, ChevronRight } from 'lucide-react';

const fireStationImage = '/src/assets/images/fire_station_eco_cafe_1781258959810.jpg';

export interface HoursConfig {
  [key: number]: { open: number; close: number; nextDay: string } | null; // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
}

export const weeklyHours: HoursConfig = {
  0: null, // Sunday
  1: null, // Monday
  2: { open: 8, close: 16, nextDay: "Tuesday 8am" },
  3: { open: 8, close: 16, nextDay: "Wednesday 8am" },
  4: { open: 8, close: 20, nextDay: "Thursday 8am" },
  5: { open: 8, close: 21, nextDay: "Friday 8am" },
  6: { open: 9, close: 16, nextDay: "Saturday 9am" },
};

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function HeroSection() {
  // Simulator states to let users check hypothetical visit times
  const [simulationDay, setSimulationDay] = useState<number>(-1); // -1 means actual current time
  const [simulationHour, setSimulationHour] = useState<number>(-1); // -1 means actual current hour

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  // Compute Salford local time. The server/client might be on PDT or UTC.
  // Salford is in the UK (Western European Time / British Summer Time).
  // Let's get the absolute timezone-offset adjusted UK Time.
  const getUKDate = (): Date => {
    // Elegant approach to format using target timezone
    const ukString = currentTime.toLocaleString('en-US', { timeZone: 'Europe/London' });
    return new Date(ukString);
  };

  const ukDate = getUKDate();
  const actualDay = ukDate.getDay();
  const actualHour = ukDate.getHours() + ukDate.getMinutes() / 60;

  // Use simulation values if selected, otherwise actual UK values
  const currentDayChecked = simulationDay !== -1 ? simulationDay : actualDay;
  const currentHourChecked = simulationHour !== -1 ? simulationHour : actualHour;

  // Compute status
  const todayHours = weeklyHours[currentDayChecked];
  let isOpen = false;
  let statusText = '';
  let statusColor = '';

  if (todayHours) {
    if (currentHourChecked >= todayHours.open && currentHourChecked < todayHours.close) {
      isOpen = true;
      const hoursRemaining = todayHours.close - currentHourChecked;
      if (hoursRemaining < 1) {
        statusText = `Open now! Closing in ${Math.round(hoursRemaining * 60)} mins`;
        statusColor = 'bg-amber-100 text-amber-800 border-amber-300';
      } else {
        statusText = `Open today until ${formatHourString(todayHours.close)}`;
        statusColor = 'bg-emerald-100 text-emerald-800 border-emerald-300';
      }
    } else {
      statusText = `Closed. Opens next on ${getOpensNextText(currentDayChecked)}`;
      statusColor = 'bg-rose-100 text-rose-800 border-rose-300';
    }
  } else {
    statusText = `Closed. Opens next on ${getOpensNextText(currentDayChecked)}`;
    statusColor = 'bg-rose-100 text-rose-800 border-rose-300';
  }

  function formatHourString(decimalHour: number): string {
    const hours = Math.floor(decimalHour);
    const mins = Math.round((decimalHour % 1) * 60);
    const suffix = hours >= 12 ? 'pm' : 'am';
    const displayHour = hours % 12 === 0 ? 12 : hours % 12;
    return `${displayHour}${mins > 0 ? `:${mins.toString().padStart(2, '0')}` : ''}${suffix}`;
  }

  function getOpensNextText(dayIdx: number): string {
    // Find the next open day starting from dayIdx
    for (let i = 1; i <= 7; i++) {
      const nextDayIdx = (dayIdx + i) % 7;
      const nextDayHours = weeklyHours[nextDayIdx];
      if (nextDayHours) {
        return `${dayNames[nextDayIdx]} at ${nextDayHours.open}${nextDayIdx >= 6 ? 'am' : 'am'}`;
      }
    }
    return "Tuesday 8am";
  }

  const resetSimulation = () => {
    setSimulationDay(-1);
    setSimulationHour(-1);
  };

  return (
    <div id="hero-section" className="relative bg-stone-900 text-stone-100 overflow-hidden rounded-3xl border border-stone-800 shadow-2xl">
      {/* Structural visual grid inside the hero area */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      {/* Converted badge */}
      <div className="absolute top-4 left-4 z-10 hidden sm:flex items-center gap-2 bg-red-600/95 text-white py-1 px-3 rounded-full text-xs font-semibold tracking-wider uppercase border border-red-500/30 shadow-lg">
        <Flame className="w-3 h-3 animate-pulse" />
        Converted Fire Engine Bay No. 1
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-12 items-center relative z-10">
        
        {/* Text Area */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-stone-400 font-mono text-sm tracking-wide">
              <span>EST. 1892</span>
              <span>•</span>
              <span className="text-red-500 font-semibold tracking-wide">UNIVERSITY OF SALFORD PARTNER</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-bold tracking-tight text-white leading-none">
              The Old <br className="hidden sm:block"/>
              <span className="text-red-500 decoration-red-600 underline-offset-8">Fire Station</span>
            </h1>
          </div>

          <p className="text-stone-300 text-base sm:text-lg leading-relaxed max-w-xl">
            A beautiful, community-focused historic landmark reimagined as a premium artisan bakery, independent kitchen, and on-site craft beer taproom. We feed souls, brew community spirits, and bake artisan sourdough fresh every single day.
          </p>

          {/* Opening Status Board */}
          <div className="bg-stone-950/80 p-5 rounded-2xl border border-stone-800 text-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors ${statusColor}`}>
                  {isOpen ? '● OPEN' : '○ CLOSED'}
                </span>
                <span className="text-stone-300 font-medium">{statusText}</span>
              </div>
              <div className="flex items-center gap-1.5 text-stone-500 font-mono text-xs">
                <Clock className="w-3.5 h-3.5" />
                <span>Salford UK: {ukDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}</span>
              </div>
            </div>

            {/* Simulated scheduler controls */}
            <div className="pt-3 border-t border-stone-800">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-stone-400 font-mono flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-red-500" />
                    Interactive Visit Planner
                  </span>
                  {(simulationDay !== -1 || simulationHour !== -1) && (
                    <button 
                      onClick={resetSimulation} 
                      className="text-xs text-red-400 hover:text-red-300 underline cursor-pointer"
                    >
                      Reset to Live Time
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 mt-1">
                  <div>
                    <label className="block text-[11px] text-stone-500 font-mono mb-1">Target Day</label>
                    <select
                      value={simulationDay}
                      onChange={(e) => setSimulationDay(parseInt(e.target.value))}
                      className="w-full bg-stone-900 border border-stone-800 rounded-lg py-1 px-2 text-stone-300 font-mono text-xs focus:ring-1 focus:ring-red-500 outline-none"
                    >
                      <option value="-1">Today (Live)</option>
                      {dayNames.map((d, idx) => (
                        <option key={idx} value={idx}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-stone-500 font-mono mb-1">Target Hour</label>
                    <select
                      value={simulationHour}
                      onChange={(e) => setSimulationHour(parseFloat(e.target.value))}
                      className="w-full bg-stone-900 border border-stone-800 rounded-lg py-1 px-2 text-stone-300 font-mono text-xs focus:ring-1 focus:ring-red-500 outline-none"
                    >
                      <option value="-1">Current (Live)</option>
                      <option value="8">8:00 AM (Breakfast start)</option>
                      <option value="11">11:00 AM (Brunch Rush)</option>
                      <option value="13">1:00 PM (Lunch Specials)</option>
                      <option value="15.5">3:30 PM (Closing-soon hours)</option>
                      <option value="18">6:00 PM (Lark Hill Brews)</option>
                      <option value="20">8:00 PM (Late Night Vibe)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-3 gap-4 font-mono text-[11px] text-stone-400 pt-2">
            <div className="flex items-center gap-2 bg-stone-950/40 p-2 rounded-xl border border-stone-800/40">
              <Beer className="w-4 h-4 text-amber-500" />
              <div>
                <p className="font-bold text-white uppercase tracking-wider">Lark Hill</p>
                <p>On-Site Brewery</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-stone-950/40 p-2 rounded-xl border border-stone-800/40">
              <Sparkles className="w-4 h-4 text-red-500" />
              <div>
                <p className="font-bold text-white uppercase tracking-wider">Sourdough</p>
                <p>36hr Fermented</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-stone-950/40 p-2 rounded-xl border border-stone-800/40">
              <Dog className="w-4 h-4 text-emerald-500" />
              <div>
                <p className="font-bold text-white uppercase tracking-wider">Friendly</p>
                <p>100% Dog Welcome</p>
              </div>
            </div>
          </div>
        </div>

        {/* Beautiful Dynamic Photo with overlay and status bounds */}
        <div className="lg:col-span-5 relative mt-6 lg:mt-0">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-video lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border-2 border-stone-850 group"
          >
            <img 
              src={fireStationImage} 
              alt="The Old Fire Station Salford" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {/* Soft gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/30" />
            
            {/* Bottom info tile inside the image */}
            <div className="absolute bottom-4 left-4 right-4 bg-stone-900/95 backdrop-blur-md p-4 rounded-xl border border-stone-700/50 shadow-lg text-xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-sm flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-red-500" />
                  The Old Fire Station
                </span>
                <span className="text-stone-400 font-mono">Salford, M5 4NL</span>
              </div>
              <p className="text-stone-300 font-light leading-snug">
                Located right opposite Peel Park, working alongside University of Salford to bake bread and serve outstanding pints.
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
