/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { RestaurantLocation } from "../types";
import { MENUS_BY_LOCATION } from "../data";
import { MapPin, Phone, Clock, Users, Calendar, Flame, ChevronRight, Compass } from "lucide-react";

interface LocationPageProps {
  location: RestaurantLocation;
  onOpenReservation: (preferredLocationName: string) => void;
  onPageChange: (pageId: string) => void;
}

export default function LocationPage({ location, onOpenReservation, onPageChange }: LocationPageProps) {
  const [activeMenuTab, setActiveMenuTab] = useState<"Lunch" | "Dinner" | "Wine & Cocktails">("Dinner");
  
  // Choose menu for this location.
  const locationMenu = MENUS_BY_LOCATION[location.id] || {};
  const currentMenuSections = locationMenu[activeMenuTab] || [];

  return (
    <div id={`location-${location.id}-page`} className="bg-neutral-950 text-neutral-300 min-h-screen pt-16">
      
      {/* 1. Hero Block with location identity */}
      <section className="relative h-[450px] sm:h-[550px] flex items-center overflow-hidden">
        {/* Dark tint overlay */}
        <div className="absolute inset-0 bg-neutral-950/60 z-1" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-black/30 z-1" />
        <img
          src={location.imageUrl}
          alt={location.name}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center animate-zoom-slow"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-2 w-full pt-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-amber-500/20 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-xs font-mono text-amber-400 uppercase tracking-widest mb-6">
              <MapPin className="w-3.5 h-3.5" />
              <span>{location.cityState}</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-white uppercase leading-none">
              {location.name}
            </h1>
            
            <p className="mt-4 text-base sm:text-lg text-neutral-300 font-sans max-w-xl leading-relaxed">
              {location.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                id="location-hero-reserve-btn"
                onClick={() => onOpenReservation(location.name)}
                className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold font-sans text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-amber-950/20 cursor-pointer"
              >
                Reserve A Table
              </button>
              <a
                href={`tel:${location.phone}`}
                className="px-6 py-3 bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-800 text-white font-bold font-sans text-xs uppercase tracking-wider rounded-xl transition-all flex items-center space-x-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {location.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Introductory columns - Wood-Fired Flavors */}
      <section className="py-20 border-b border-neutral-900 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 text-left space-y-4">
              <p className="text-xs font-mono text-[#d97706] uppercase tracking-widest">
                The Rugged Saloon Ambiance
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white uppercase tracking-wide">
                Wood-Fired Flavors & Rustic Elegance
              </h2>
              <div className="w-16 h-1 bg-amber-500 rounded-full" />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm text-neutral-400 leading-relaxed">
              <p>
                Our signature cooking engine utilizes direct oak, hickory, and mesquite fire heat, constructing rich smokiness with extreme flavor caramelization. Senses are instantly excited upon entering the room, dominated by towering fire pits and custom raw iron grills.
              </p>
              <p>
                Whether you select our USDA Prime ribeye directly from the mesquite embers, our sweet sugar-cured duck breasts, or our famous homemade huckleberries margarita, you are treating yourself to genuine Western warmth and culinary precision.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Interactive Menu Tab-panels */}
      <section className="py-24 bg-neutral-950/40 border-b border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono text-amber-500 uppercase tracking-widest">
              Flavors of the West
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-black text-white uppercase mt-2 tracking-wide">
              Explore Our Menus
            </h2>
            <p className="text-xs text-neutral-500 font-sans mt-3">
              *Menus are subject to micro-seasonal adjustments depending on regional wood fuel and farm-fresh ingredients availability. All meats are cut by hand.
            </p>
          </div>

          {/* Menu switcher Tabs */}
          <div className="flex justify-center border-b border-neutral-900 mb-12">
            <div className="flex space-x-2 bg-neutral-900/60 p-1.5 rounded-xl border border-neutral-800">
              {(["Lunch", "Dinner", "Wine & Cocktails"] as const).map((tab) => (
                <button
                  key={tab}
                  id={`menu-tab-${tab.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => setActiveMenuTab(tab)}
                  className={`px-5 py-2.5 rounded-lg text-xs uppercase font-sans font-bold tracking-wider transition-all cursor-pointer ${
                    activeMenuTab === tab
                      ? "bg-amber-500 text-neutral-950 shadow-md"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Render Menu Sections */}
          {currentMenuSections.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {currentMenuSections.map((section, idx) => (
                <div key={idx} className="space-y-8">
                  <h3 className="font-serif text-lg font-bold text-amber-500 uppercase tracking-widest border-b border-neutral-900 pb-2.5 max-w-xs">
                    {section.title}
                  </h3>
                  
                  <div className="space-y-6">
                    {section.items.map((item) => (
                      <div key={item.id} className="group relative pr-4">
                        <div className="flex justify-between items-baseline gap-4">
                          <h4 className="font-serif text-sm font-bold text-white group-hover:text-amber-400 transition-colors uppercase tracking-wide">
                            {item.name}
                          </h4>
                          <span className="w-12 h-px bg-neutral-900 border-b border-dashed border-neutral-800 flex-grow" />
                          <span className="font-mono text-xs font-bold text-amber-400">
                            ${item.price}
                          </span>
                        </div>
                        
                        <p className="text-xs text-neutral-400 mt-1.5 font-sans leading-relaxed">
                          {item.description}
                        </p>
                        
                        {item.tags && item.tags.length > 0 && (
                          <div className="flex gap-1.5 mt-2">
                            {item.tags.map((tg) => (
                              <span
                                key={tg}
                                className={`text-[8.5px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-sm ${
                                  tg === "GF"
                                    ? "bg-emerald-950/40 text-emerald-400 border border-emerald-900/50"
                                    : tg === "Signature"
                                    ? "bg-amber-950/40 text-amber-400 border border-amber-900/50"
                                    : "bg-red-950/40 text-red-400 border border-red-900/50"
                                }`}
                              >
                                {tg === "GF" ? "Gluten-Free" : tg}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-neutral-500 text-xs font-mono">
              Dinner service currently exclusive - menu updating
            </div>
          )}

        </div>
      </section>

      {/* 4. Location Details and Interactive Map (Bento Layout) */}
      <section className="py-24 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Sidebar info (5 columns) */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-2xl p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white uppercase tracking-wide">
                    Find the Saloon
                  </h3>
                  <div className="w-10 h-0.5 bg-amber-500 rounded-full mt-2" />
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3.5 text-xs">
                    <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white">{location.name}</p>
                      <p className="text-neutral-400 mt-0.5">{location.address}</p>
                      <p className="text-neutral-400">{location.cityState}</p>
                      <a
                        href={location.mapUrl}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="inline-flex items-center text-amber-500 hover:text-amber-400 font-bold uppercase text-[10px] tracking-widest mt-2"
                      >
                        <span>Open in Google Maps</span>
                        <Compass className="w-3.5 h-3.5 ml-1" />
                      </a>
                    </div>
                  </div>

                  <div className="border-t border-neutral-800 pt-4 flex items-start space-x-3.5 text-xs">
                    <Phone className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-neutral-500 uppercase tracking-widest text-[9.5px]">Direct Line</span>
                      <a href={`tel:${location.phone}`} className="text-white font-bold hover:text-amber-400 text-sm mt-0.5 block">
                        {location.phone}
                      </a>
                    </div>
                  </div>

                  <div className="border-t border-neutral-800 pt-4 flex items-start space-x-3.5 text-xs">
                    <Clock className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div className="w-full">
                      <span className="block text-neutral-500 uppercase tracking-widest text-[9.5px] mb-1.5">Saloon Hours</span>
                      <div className="space-y-1.5 font-mono text-[11px]">
                        {location.hours.map((hr, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span className="text-neutral-400 font-sans">{hr.days}</span>
                            <span className="text-white">{hr.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-neutral-800 pt-4 flex items-start space-x-3.5 text-xs">
                    <Users className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-neutral-500 uppercase tracking-widest text-[9.5px]">Private Events Capacity</span>
                      <p className="text-white font-bold mt-0.5">
                        {location.capacityPrivateDining}
                      </p>
                      <button
                        onClick={() => {
                          onPageChange("private-dining");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="inline-flex items-center text-amber-500 hover:text-amber-400 font-bold uppercase text-[10px] tracking-widest mt-1.5"
                      >
                        <span>Request Private Room</span>
                        <ChevronRight className="w-4 h-4 ml-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Embed Map Frame (7 columns) */}
            <div className="lg:col-span-7 h-[350px] lg:h-auto min-h-[400px] border border-neutral-800 rounded-2xl overflow-hidden bg-neutral-900 shadow-xl relative">
              <iframe
                src={location.embedMapUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.2)" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
                title={`Map of ${location.name}`}
                className="absolute inset-0 w-full h-full"
              />
            </div>

          </div>
        </div>
      </section>

      {/* 5. Custom reservation reminder banner */}
      <section className="py-20 bg-gradient-to-r from-neutral-950 via-amber-950/20 to-neutral-950 border-t border-neutral-900 border-b border-neutral-900">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <Flame className="w-8 h-8 text-amber-500 mx-auto fill-amber-500 animate-pulse" />
          <h3 className="font-serif text-3xl font-bold tracking-wide text-white uppercase">
            Book your Table at {location.shortName}
          </h3>
          <p className="text-sm text-neutral-400 max-w-lg mx-auto leading-relaxed">
            Walk-ins are welcomed in the bar and saloon decks, but we highly counsel locking down a dining table reservation in advance for weekend dinners.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onOpenReservation(location.name)}
              className="px-8 py-3 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold font-sans text-xs uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer"
            >
              Book Table Online Now
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
