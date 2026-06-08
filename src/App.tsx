/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { PageId, ReservationRequest } from "./types";
import { LOCATIONS, ASSETS, REWARDS_DEETS, STORY_SECTIONS } from "./data";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ReservationModal from "./components/ReservationModal";
import LocationPage from "./components/LocationPage";
import PrivateDiningForm from "./components/PrivateDiningForm";
import FaqAccordion from "./components/FaqAccordion";
import {
  Flame,
  ArrowRight,
  Gift,
  CheckCircle,
  Calendar,
  Sparkles,
  MapPin,
  Clock,
  Send,
  User,
  Check,
  Phone,
  ChevronRight
} from "lucide-react";

export default function App() {
  // Navigation Routing Simulation state
  const [activePage, setActivePage] = useState<PageId>("home");
  
  // Reservation Modal state
  const [reserveOpen, setReserveOpen] = useState(false);
  const [prefilledLoc, setPrefilledLoc] = useState<string | undefined>(undefined);

  // Home Page Interaction State
  const [activeHighlightTab, setActiveHighlightTab] = useState<"steak" | "salmon" | "duck">("steak");
  
  // Interactive Story Timeline state
  const [selectedYearIdx, setSelectedYearIdx] = useState(0);

  // Contact Page Form state
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({
    location: "Downtown Austin",
    name: "",
    email: "",
    subject: "General Inquiry",
    message: ""
  });
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});

  const handleOpenReservation = (preferredLoc?: string) => {
    setPrefilledLoc(preferredLoc);
    setReserveOpen(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!contactForm.name.trim()) errs.name = "Your name is required.";
    if (!contactForm.email.trim() || !contactForm.email.includes("@")) errs.email = "A valid contact email is required.";
    if (!contactForm.message.trim()) errs.message = "Please write a brief message.";

    if (Object.keys(errs).length > 0) {
      setContactErrors(errs);
      return;
    }

    setContactErrors({});
    setContactSubmitted(true);
    setTimeout(() => {
      setContactForm({
        location: "Downtown Austin",
        name: "",
        email: "",
        subject: "General Inquiry",
        message: ""
      });
      setContactSubmitted(false);
    }, 5000);
  };

  const currentLocObj = LOCATIONS.find((loc) => loc.id === activePage);

  // Render Page Content based on active navigation page ID
  const renderPageContent = () => {
    if (currentLocObj) {
      return (
        <LocationPage
          location={currentLocObj}
          onOpenReservation={handleOpenReservation}
          onPageChange={(p) => setActivePage(p as PageId)}
        />
      );
    }

    switch (activePage) {
      case "our-story":
        return (
          <div id="story-page" className="bg-neutral-950 text-neutral-300 pt-16 min-h-screen">
            
            {/* 1. Hero */}
            <section className="relative h-[380px] sm:h-[450px] flex items-center overflow-hidden">
              <div className="absolute inset-0 bg-neutral-950/65 z-1" />
              <img
                src={ASSETS.heroStory}
                alt="Philosophy of Flame"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-2 w-full text-center">
                <span className="text-xs font-mono tracking-widest text-amber-500 uppercase">
                  Where Rugged Meets Refined
                </span>
                <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-white uppercase mt-4">
                  Our Story
                </h1>
                <p className="mt-4 text-xs sm:text-sm text-neutral-300 font-mono tracking-widest uppercase">
                  A Heritage Forged in Wood Fire and Frontier Luxury
                </p>
              </div>
            </section>

            {/* 2. Timeline segment */}
            <section className="py-24 bg-neutral-950/80 border-b border-neutral-900">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-xl mx-auto mb-16">
                  <span className="text-[11px] font-mono tracking-widest text-[#d97706] uppercase font-bold">
                    Chronicle of the Fire
                  </span>
                  <h2 className="text-3xl font-serif font-bold text-white uppercase mt-2">
                    {STORY_SECTIONS.history.title}
                  </h2>
                  <p className="text-xs text-neutral-400 mt-3 font-sans leading-relaxed">
                    Over two decades of dedication to traditional wood-grilling, and handcrafted Western hospitality.
                  </p>
                </div>

                {/* Timeline Interactive Bar */}
                <div className="flex flex-col md:flex-row md:items-start justify-between relative gap-8">
                  {/* Timeline connectors */}
                  <div className="hidden md:block absolute top-[18px] left-6 right-6 h-[2px] bg-neutral-900" />
                  
                  {STORY_SECTIONS.history.timeline.map((item, idx) => {
                    const isSelected = selectedYearIdx === idx;
                    return (
                      <div
                        key={idx}
                        className="relative flex-1 flex flex-col items-center md:items-start text-center md:text-left group cursor-pointer"
                        onClick={() => setSelectedYearIdx(idx)}
                      >
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold text-xs border-2 transition-all relative z-2 ${
                            isSelected
                              ? "bg-amber-500 border-amber-500 text-neutral-950 scale-110 shadow-lg shadow-amber-950/30"
                              : "bg-neutral-950 border-neutral-800 text-neutral-400 group-hover:border-neutral-700 group-hover:text-white"
                          }`}
                        >
                          {item.year}
                        </div>
                        
                        <h4 className={`mt-4 font-serif text-sm font-bold uppercase tracking-wider transition-colors ${isSelected ? "text-amber-400" : "text-neutral-300 group-hover:text-white"}`}>
                          {item.title}
                        </h4>
                        
                        <p className={`mt-2 text-xs leading-relaxed max-w-xs transition-colors ${isSelected ? "text-neutral-300" : "text-neutral-500 group-hover:text-neutral-400"}`}>
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

              </div>
            </section>

            {/* 3. Philosophy section */}
            <section className="py-24 bg-neutral-950">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  
                  {/* Philosophy Image */}
                  <div className="relative group rounded-2xl overflow-hidden shadow-2xl border border-neutral-900 aspect-video lg:aspect-square">
                    <img
                      src={ASSETS.ambianceFire}
                      alt="Philosophy of Flame image"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/10 to-transparent" />
                    <div className="absolute bottom-6 left-6 flex items-center space-x-2.5">
                      <Flame className="w-5 h-5 text-amber-500 fill-amber-500" />
                      <span className="font-mono text-[10px] uppercase tracking-widest text-amber-400 font-semibold bg-neutral-950/60 px-2.5 py-1 rounded-md border border-amber-500/20">
                        Daily Wood Fuel-Chopping
                      </span>
                    </div>
                  </div>

                  {/* Philosophy Text */}
                  <div className="space-y-6 text-left">
                    <span className="text-[11px] font-mono tracking-widest text-[#d97706] uppercase font-bold">
                      The Living Grate
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white uppercase tracking-wide">
                      {STORY_SECTIONS.philosophy.title}
                    </h2>
                    <div className="w-12 h-1 bg-amber-500 rounded-full" />
                    
                    <p className="text-sm text-neutral-300 leading-relaxed font-sans">
                      {STORY_SECTIONS.philosophy.paragraph1}
                    </p>
                    <p className="text-sm text-neutral-400 leading-relaxed font-sans">
                      {STORY_SECTIONS.philosophy.paragraph2}
                    </p>

                    <div className="border border-neutral-850 p-4 rounded-xl bg-neutral-900/40 text-xs text-neutral-400 leading-relaxed max-w-md">
                      <span className="font-bold text-white block uppercase mb-1.5 font-mono text-[10px] tracking-widest text-amber-500">
                        Did You Know?
                      </span>
                      We burn over dozens of cords of real split wood (Texas mesquite, sturdy cedar, and seasoned oak) every calendar quarter to fuel our multi-tiered spit rotisseries and hearth grates.
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* 4. Experience grid (Saloons & cellars) */}
            <section className="py-24 bg-neutral-950/40 border-t border-neutral-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <span className="text-xs font-mono tracking-widest text-amber-500 uppercase">
                  Rugged Luxury Detail
                </span>
                <h2 className="text-3xl font-serif font-bold text-white uppercase mt-2">
                  Where Rugged Meets Refined
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-left">
                  
                  <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-4">
                    <span className="font-mono text-xs text-[#d97706] uppercase tracking-widest font-bold">01. The Saloon Cabinets</span>
                    <h4 className="font-serif text-lg font-bold text-white uppercase tracking-wider">Aesthetic Rhythm</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Wrought-iron frameworks, deep leather booths, local stonemasonry, and cords of hand-split logs evoke the warmth of an elegant ranch estate.
                    </p>
                  </div>

                  <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-4">
                    <span className="font-mono text-xs text-[#d97706] uppercase tracking-widest font-bold">02. Spit-Rotisseries</span>
                    <h4 className="font-serif text-lg font-bold text-white uppercase tracking-wider">Hearth Craftsmanship</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Custom-fabricated rotating rotisseries suspend our signature half chickens, pork shoulders, and wild poultry directly above smoking hardwood coal beds.
                    </p>
                  </div>

                  <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-4">
                    <span className="font-mono text-xs text-[#d97706] uppercase tracking-widest font-bold">03. The Vault Cellars</span>
                    <h4 className="font-serif text-lg font-bold text-white uppercase tracking-wider">Discerning Pairings</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Each branch carries over a hundred select Napa Valley, Sonoma, and international bottles, curated daily to accompany smoking barbecue flavors.
                    </p>
                  </div>

                </div>
              </div>
            </section>

          </div>
        );

      case "private-dining":
        return (
          <div id="private-page" className="bg-neutral-950 text-neutral-300 pt-16 min-h-screen">
            
            {/* 1. Hero */}
            <section className="relative h-[380px] sm:h-[450px] flex items-center overflow-hidden">
              <div className="absolute inset-0 bg-neutral-950/65 z-1" />
              <img
                src={ASSETS.heroPrivate}
                alt="Sophisticated private dining room setup"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-2 w-full text-center">
                <span className="text-xs font-mono tracking-widest text-amber-500 uppercase">
                  Banquet, Celebrations & Corporate Slates
                </span>
                <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-white uppercase mt-4">
                  Private Dining & Events
                </h1>
                <p className="mt-4 text-xs sm:text-sm text-neutral-300 font-mono tracking-widest uppercase">
                  Bespoke Spaces Crafted for Memorable Gatherings
                </p>
              </div>
            </section>

            {/* 2. Space Spotlights */}
            <section className="py-24 bg-neutral-950">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-xl mx-auto mb-16">
                  <span className="text-[11px] font-mono tracking-widest text-[#d97706] uppercase font-bold">
                    Curated Venues
                  </span>
                  <h2 className="text-3xl font-serif font-bold text-white uppercase mt-2">
                    Sophisticated Spaces
                  </h2>
                  <p className="text-xs text-neutral-400 mt-2">
                    Our dining rooms host anywhere from 10 to 140 seated guests in luxurious seclusion.
                  </p>
                </div>

                {/* Locations Capacities Bento */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {LOCATIONS.map((loc) => (
                    <div key={loc.id} className="bg-neutral-900 border border-neutral-850 rounded-2xl overflow-hidden hover:border-neutral-700 transition-all flex flex-col group">
                      <div className="aspect-video relative overflow-hidden">
                        <img
                          src={loc.imageUrl}
                          alt={loc.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-neutral-950/30" />
                      </div>
                      
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-serif text-base font-bold text-white uppercase tracking-wide group-hover:text-amber-400 transition-colors">
                            {loc.name}
                          </h4>
                          <p className="text-xs text-neutral-500 mt-1">{loc.address}, {loc.cityState}</p>
                          
                          <p className="text-xs text-neutral-400 mt-3.5 leading-relaxed font-sans">
                            Features dedicated bars, projection gear, custom rustic brick, and personalized sound mixers.
                          </p>
                        </div>

                        <div className="border-t border-neutral-850 pt-4 mt-6">
                          <span className="block text-[10px] uppercase tracking-widest text-neutral-500 font-mono font-bold mb-1">Max Capacity</span>
                          <span className="text-amber-500 font-bold font-sans text-xs">
                            {loc.capacityPrivateDining}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>

            {/* 3. Event Details grid & Embedded Form */}
            <section className="py-24 bg-neutral-950/40 border-t border-neutral-900 border-b border-neutral-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                  
                  {/* Info points (4 columns) */}
                  <div className="lg:col-span-4 space-y-8 text-left lg:sticky lg:top-24">
                    <div>
                      <span className="text-xs font-mono text-amber-500 uppercase tracking-widest">
                        The Event Package
                      </span>
                      <h3 className="font-serif text-3xl font-black text-white uppercase mt-2">
                        Atmospheric Dining
                      </h3>
                      <div className="w-12 h-1 bg-amber-500 rounded-full mt-3 animate-pulse" />
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-start space-x-3.5">
                        <div className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                          ✓
                        </div>
                        <div>
                          <h5 className="font-serif text-xs font-bold uppercase tracking-wider text-white">Customizable Menus</h5>
                          <p className="text-xs text-neutral-400 mt-1">Choose from our pre-selected multi-course options, including hand-cut steaks, premium seafood, and shareable family sides.</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3.5">
                        <div className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                          ✓
                        </div>
                        <div>
                          <h5 className="font-serif text-xs font-bold uppercase tracking-wider text-white">Full Audiovisual Integrations</h5>
                          <p className="text-xs text-neutral-400 mt-1">High-definition ceiling projectors, wired microphones, high-speed Wi-Fi, and zone audio mixers fully included.</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3.5">
                        <div className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                          ✓
                        </div>
                        <div>
                          <h5 className="font-serif text-xs font-bold uppercase tracking-wider text-white">Dedicated Saloon Teams</h5>
                          <p className="text-xs text-neutral-400 mt-1">Dedicated event coordinators and visual staff remain at your beck and call throughout your entire celebration.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Form (8 columns) */}
                  <div className="lg:col-span-8">
                    <PrivateDiningForm />
                  </div>

                </div>

              </div>
            </section>

          </div>
        );

      case "contact":
        return (
          <div id="contact-page" className="bg-neutral-950 text-neutral-300 pt-16 min-h-screen">
            
            {/* 1. Hero */}
            <section className="relative h-[350px] sm:h-[400px] flex items-center overflow-hidden">
              <div className="absolute inset-0 bg-neutral-950/65 z-1" />
              <img
                src={ASSETS.heroContact}
                alt="Roaring Fork visual aesthetic"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-bottom"
              />
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-2 w-full text-center">
                <span className="text-xs font-mono tracking-widest text-amber-500 uppercase">
                  Have a question or request?
                </span>
                <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-white uppercase mt-4">
                  Get in Touch
                </h1>
                <p className="mt-4 text-xs sm:text-sm text-neutral-300 font-mono tracking-widest uppercase">
                  Our saloon team is ready to welcome your queries
                </p>
              </div>
            </section>

            {/* 2. Interactive message dispatcher & Branch Details grid */}
            <section className="py-24 bg-neutral-950">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                  
                  {/* Left Column (7 columns): Dispatch message block */}
                  <div className="lg:col-span-7 bg-neutral-900 border border-neutral-850 rounded-2xl p-6 sm:p-10 shadow-xl space-y-6 text-left">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-white uppercase tracking-wide">
                        Send a Message
                      </h3>
                      <p className="text-xs text-neutral-400 mt-1">
                        Use this secure layout to send inquiries, leave guest reviews, or query about dynamic career slots.
                      </p>
                    </div>

                    {!contactSubmitted ? (
                      <form onSubmit={handleContactSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Your Name</label>
                            <input
                              type="text"
                              placeholder="John Smith"
                              value={contactForm.name}
                              onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                            />
                            {contactErrors.name && <p className="text-red-400 text-xs mt-1">{contactErrors.name}</p>}
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Email Address</label>
                            <input
                              type="email"
                              placeholder="john.smith@gmail.com"
                              value={contactForm.email}
                              onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                            />
                            {contactErrors.email && <p className="text-red-400 text-xs mt-1">{contactErrors.email}</p>}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Target Location</label>
                            <select
                              value={contactForm.location}
                              onChange={(e) => setContactForm({ ...contactForm, location: e.target.value })}
                              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500 cursor-pointer"
                            >
                              <option>Downtown Austin</option>
                              <option>Stonelake Austin</option>
                              <option>Scottsdale, Arizona</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Subject Matter</label>
                            <input
                              type="text"
                              placeholder="General Question"
                              value={contactForm.subject}
                              onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Your Message</label>
                          <textarea
                            placeholder="Write your review, dynamic service requests, or corporate reservation inquiry details here..."
                            rows={4}
                            value={contactForm.message}
                            onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500 resize-none"
                          />
                          {contactErrors.message && <p className="text-red-400 text-xs mt-1">{contactErrors.message}</p>}
                        </div>

                        <div className="pt-2">
                          <button
                            type="submit"
                            id="contact-submit"
                            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold font-sans text-xs uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer flex items-center space-x-2"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Dispatch Message</span>
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-6 text-center space-y-3 animate-fade-in">
                        <Check className="w-8 h-8 text-amber-500 mx-auto" />
                        <h4 className="font-serif text-lg font-bold text-white uppercase tracking-wider">Message Dispatched!</h4>
                        <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                          Sincere appreciation, {contactForm.name}. We successfully saved your message and delegated it to the saloon leader at {contactForm.location}. We will correspond with you soon!
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Right Column (5 columns): Our locations details sidebar */}
                  <div className="lg:col-span-5 space-y-6 text-left">
                    <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wide border-b border-neutral-900 pb-2">
                      Our Locations
                    </h3>

                    <div className="space-y-4">
                      {LOCATIONS.map((loc) => (
                        <div
                          key={loc.id}
                          className="p-5 bg-neutral-900/40 border border-neutral-850 rounded-2xl hover:border-neutral-850 hover:bg-neutral-900/60 transition-all space-y-3"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">{loc.name}</h4>
                              <p className="text-[11px] text-neutral-500 mt-0.5">{loc.address}, {loc.cityState}</p>
                            </div>
                            <button
                              onClick={() => {
                                setActivePage(loc.id);
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                              className="text-[10px] font-mono font-bold tracking-wider uppercase text-amber-500 hover:text-amber-400"
                            >
                              Explore
                            </button>
                          </div>
                          
                          <div className="flex justify-between items-center text-[10px] font-mono border-t border-neutral-900 pt-2.5 mt-2.5">
                            <a href={`tel:${loc.phone}`} className="text-amber-500 font-bold flex items-center">
                              <Phone className="w-3 h-3 mr-1" />
                              {loc.phone}
                            </a>
                            <button
                              onClick={() => handleOpenReservation(loc.name)}
                              className="text-white hover:text-amber-400 font-bold uppercase tracking-widest flex items-center"
                            >
                              <Calendar className="w-3 h-3 mr-1" />
                              Book Bed
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </section>

            {/* 3. FAQ Accordion section */}
            <section className="py-24 bg-neutral-950/40 border-t border-neutral-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FaqAccordion />
              </div>
            </section>

          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-neutral-950 text-neutral-300 min-h-screen font-sans antialiased text-left selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Dynamic Header */}
      <Header
        activePage={activePage}
        onPageChange={setActivePage}
        onOpenReservation={handleOpenReservation}
      />

      {/* Main Container */}
      <main id="main-content-flow">
        {activePage === "home" ? (
          <div id="home-page-flow" className="animate-fade-in text-left">
            
            {/* 1. Hero Block with massive slider overlay */}
            <section className="relative min-h-[550px] sm:min-h-[650px] lg:h-screen flex items-center overflow-hidden">
              <div className="absolute inset-0 bg-neutral-950/60 z-1" />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-black/35 z-1" />
              <img
                src={ASSETS.heroHome}
                alt="Open flame wood-fired rotisserie grill"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center animate-zoom-slow"
              />

              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-2 w-full text-center lg:text-left pt-20">
                <div className="max-w-3xl">
                  
                  {/* Decorative line */}
                  <div className="flex items-center space-x-2 justify-center lg:justify-start mb-4">
                    <span className="w-6 h-px bg-amber-500" />
                    <span className="font-mono text-xs text-amber-500 uppercase tracking-[0.25em] font-bold">
                      rugged meets refined
                    </span>
                    <span className="w-6 h-px bg-amber-500" />
                  </div>

                  {/* High display title */}
                  <h1 className="text-4.5xl sm:text-6.5xl lg:text-7xl font-serif font-black uppercase text-white leading-[0.9] tracking-tight">
                    Crafted by Fire, <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-400 to-[#ea580c] select-none">
                      Refined
                    </span> by Tradition.
                  </h1>

                  <p className="mt-6 text-sm sm:text-base lg:text-lg text-neutral-300 leading-relaxed font-sans max-w-xl mx-auto lg:mx-0">
                    Welcome to Roaring Fork. Our signature American Western cooking is fueled by seasoned mesquite, oak, and hickory firewood coals, constructing deep, rugged warmth side-by-side with culinary precision.
                  </p>

                  <div className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4">
                    <button
                      id="hero-reserve-cta"
                      onClick={() => handleOpenReservation()}
                      className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-neutral-950 font-bold font-sans text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg hover:-translate-y-0.5 cursor-pointer"
                    >
                      Book A Table
                    </button>
                    <button
                      id="hero-locations-cta"
                      onClick={() => {
                        const ele = document.getElementById("home-locations-section");
                        if (ele) ele.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="w-full sm:w-auto px-8 py-3.5 bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-800 text-white font-bold font-sans text-xs uppercase tracking-widest rounded-xl transition-all flex items-center justify-center space-x-2"
                    >
                      <span>Explore Saloons</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </div>
            </section>

            {/* 2. Brand Pitch: Where Rugged Meets Refined */}
            <section className="py-24 bg-neutral-950 border-b border-neutral-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                  
                  {/* Left block information */}
                  <div className="lg:col-span-5 space-y-6 text-left">
                    <span className="text-xs font-mono tracking-widest text-amber-500 uppercase font-bold">
                      Our Heritage
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white uppercase tracking-wide">
                      Where Rugged Meets Refined
                    </h2>
                    <div className="w-12 h-1 bg-amber-500 rounded-full" />
                    <p className="text-sm text-neutral-400 leading-relaxed font-sans">
                      Roaring Fork matches raw ingredients, intense wood smoke, and the heat of custom open-fire hearth grids to construct dishes that celebrate American Western frontiers.
                    </p>
                    <p className="text-sm text-neutral-400 leading-relaxed font-sans">
                      Our rustic-luxurious dining saloons feature rough-cut timber logs, handcrafted stone fireplaces, robust leather seating configurations, and deep-amber ambient chandeliers that frame beautiful wining and dining nights.
                    </p>
                    <div className="pt-2">
                      <button
                        onClick={() => {
                          setActivePage("our-story");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="inline-flex items-center text-xs font-bold text-amber-500 hover:text-amber-400 uppercase tracking-widest"
                      >
                        <span>Learn Our Heritage Story</span>
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </button>
                    </div>
                  </div>

                  {/* Right block images (double layered grids) */}
                  <div className="lg:col-span-7 grid grid-cols-2 gap-4 relative">
                    <div className="rounded-2xl overflow-hidden shadow-lg aspect-square bg-neutral-900 border border-neutral-900">
                      <img
                        src={ASSETS.steak}
                        alt="Wood fired steak on flame"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="rounded-2xl overflow-hidden shadow-lg aspect-square bg-neutral-900 border border-neutral-900 mt-8">
                      <img
                        src={ASSETS.salmon}
                        alt="Cedar plank salmon"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                </div>

              </div>
            </section>

            {/* 3. Interactive Flavors of the West Tabbed Showcases */}
            <section className="py-24 bg-neutral-950/40 border-b border-neutral-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-xl mx-auto mb-16">
                  <span className="text-xs font-mono tracking-widest text-[#d97706] uppercase font-bold">
                    The Culinary Flame
                  </span>
                  <h2 className="text-3xl font-serif font-bold text-white uppercase mt-2">
                    Flavors of the West
                  </h2>
                  <p className="text-xs text-neutral-500 mt-2 font-sans">
                    Click tabs below to view signature items, fully characterized by intensive wood smoke.
                  </p>
                </div>

                {/* Sub-switcher tabs */}
                <div className="flex justify-center mb-12">
                  <div className="flex space-x-1.5 bg-neutral-900 border border-neutral-850 p-1.5 rounded-xl">
                    <button
                      onClick={() => setActiveHighlightTab("steak")}
                      className={`px-4 py-2.5 rounded-md text-xs font-bold font-sans uppercase tracking-wider transition-all cursor-pointer ${
                        activeHighlightTab === "steak"
                          ? "bg-amber-500 text-neutral-950"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      Wood-Fired Ribeye
                    </button>
                    <button
                      onClick={() => setActiveHighlightTab("salmon")}
                      className={`px-4 py-2.5 rounded-md text-xs font-bold font-sans uppercase tracking-wider transition-all cursor-pointer ${
                        activeHighlightTab === "salmon"
                          ? "bg-amber-500 text-neutral-950"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      Cedar Plank Salmon
                    </button>
                    <button
                      onClick={() => setActiveHighlightTab("duck")}
                      className={`px-4 py-2.5 rounded-md text-xs font-bold font-sans uppercase tracking-wider transition-all cursor-pointer ${
                        activeHighlightTab === "duck"
                          ? "bg-amber-500 text-neutral-950"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      Sugar-Cured Duck
                    </button>
                  </div>
                </div>

                {/* Tab content panel */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-neutral-900/30 border border-neutral-850 rounded-3xl p-6 sm:p-10">
                  <div className="lg:col-span-5 relative rounded-2xl overflow-hidden aspect-video lg:aspect-square border border-neutral-800 bg-neutral-950">
                    <img
                      src={
                        activeHighlightTab === "steak"
                          ? ASSETS.steak
                          : activeHighlightTab === "salmon"
                          ? ASSETS.salmon
                          : ASSETS.chicken
                      }
                      alt={activeHighlightTab}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="lg:col-span-7 text-left space-y-5">
                    <div className="inline-flex items-center space-x-1 px-3 py-1 bg-amber-500/15 border border-amber-500/20 text-amber-400 rounded-md font-mono text-[9.5px] uppercase tracking-wider">
                      <Sparkles className="w-3 h-3 text-amber-500" />
                      <span>Signature Wood Flavor</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3.5xl font-bold uppercase text-white leading-tight">
                      {activeHighlightTab === "steak"
                        ? "Wood-Fired Marbled Ribeye (16oz)"
                        : activeHighlightTab === "salmon"
                        ? "Hearth Cedar Plank Salmon"
                        : "Sugar-Cured Duck Breast"}
                    </h3>

                    <p className="text-sm text-neutral-300 leading-relaxed font-sans">
                      {activeHighlightTab === "steak"
                        ? "Seasoned with raw sea salt, cracked peppercorns, and slow-seared over glowing mesquite hearth grids. The wood heat constructs a perfect crispy caramelized exterior crust while locking in luxurious premium juices."
                        : activeHighlightTab === "salmon"
                        ? "Fresh, rich Scottish salmon oven-baked flat on cedar wood planks over blazing cherry coals. As the cedar burns subtly, intense wood oils wrap the salmon, glazed beautifully in apricot soy reduction."
                        : "Cured carefully in natural raw brown cane sugar, then charcoal grilled over red oak fire logs. Served on a rich country skillet bed of sweet potato hash, layered with robust maple-bacon pieces and sweet sour cherry jus."}
                    </p>

                    <div className="border-t border-neutral-800 pt-5 flex items-center justify-between">
                      <span className="font-mono text-xs text-neutral-500">
                        ESTIMATED PRICE: <span className="text-amber-400 font-bold">${activeHighlightTab === "steak" ? "48" : activeHighlightTab === "salmon" ? "29" : "31"}</span>
                      </span>
                      <button
                        onClick={() => handleOpenReservation()}
                        className="text-white hover:text-amber-500 font-bold uppercase tracking-widest text-xs flex items-center"
                      >
                        <span>Reserve Table</span>
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* 4. Spirit of the West: Cocktails focus */}
            <section className="py-24 bg-neutral-950">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                  
                  {/* Text column (7 columns) */}
                  <div className="lg:col-span-7 text-left space-y-6 lg:order-2">
                    <span className="text-xs font-mono tracking-widest text-amber-500 uppercase font-bold">
                      Handcrafted Libations
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white uppercase tracking-wide">
                      The Spirit of the West
                    </h2>
                    <div className="w-12 h-1 bg-amber-500 rounded-full" />
                    
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      Our dynamic cocktail cabinets focus heavily on premium Mexican blue agave tequilas, Kentucky rye mash bourbons, and local craft brews. 
                    </p>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      Our uncontested bar king remains the <span className="text-white font-bold">Famous Huckleberry Frozen Margarita</span>, featuring silver tequila and custom lime liquids swirled together with hand-harvested Montana wild huckleberry jam.
                    </p>

                    <div className="pt-4 grid grid-cols-2 gap-4 text-xs">
                      <div className="border border-neutral-900 rounded-xl p-3.5 bg-neutral-900/30">
                        <span className="block text-white font-serif uppercase tracking-wider font-bold text-xs">Frozen Original</span>
                        <span className="text-neutral-500 block mt-1">Our legend served in salted rocks glasses.</span>
                      </div>
                      <div className="border border-neutral-900 rounded-xl p-3.5 bg-neutral-900/30">
                        <span className="block text-white font-serif uppercase tracking-wider font-bold text-xs">Governor's Old Fashioned</span>
                        <span className="text-neutral-500 block mt-1">Barrel maple, orange peels, smoking wood.</span>
                      </div>
                    </div>
                  </div>

                  {/* Image column (5 columns) */}
                  <div className="lg:col-span-5 relative rounded-2xl overflow-hidden aspect-square border border-neutral-900 shadow-2xl bg-neutral-900 lg:order-1">
                    <img
                      src={ASSETS.margarita}
                      alt="Roaring Fork margarita cocktail cocktail"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 to-transparent" />
                  </div>

                </div>
              </div>
            </section>

            {/* 5. Saloon branches overview */}
            <section id="home-locations-section" className="py-24 bg-neutral-950/40 border-t border-neutral-900 border-b border-neutral-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-xl mx-auto mb-16">
                  <span className="text-xs font-mono tracking-widest text-amber-500 uppercase">
                    Saloon Sites
                  </span>
                  <h2 className="text-3xl font-serif font-black text-white uppercase mt-2 tracking-wide">
                    Our Saloon Locations
                  </h2>
                  <p className="text-xs text-neutral-400 mt-2 font-sans">
                    Find our rustic fires and open rotisseries nearest to you.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {LOCATIONS.map((loc) => (
                    <div
                      key={loc.id}
                      className="bg-neutral-900 border border-neutral-850 rounded-2xl overflow-hidden hover:border-neutral-700 hover:bg-neutral-900/80 transition-all flex flex-col justify-between group h-full shadow-lg"
                    >
                      <div>
                        {/* Image backdrop */}
                        <div className="aspect-video relative overflow-hidden bg-neutral-950">
                          <img
                            src={loc.imageUrl}
                            alt={loc.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-neutral-950/20" />
                        </div>
                        
                        <div className="p-6 text-left space-y-3">
                          <h3 className="font-serif text-base font-bold text-white uppercase tracking-wider group-hover:text-amber-400 transition-colors">
                            {loc.name}
                          </h3>
                          <p className="text-[11px] text-neutral-500 font-mono tracking-tight">{loc.address}, {loc.cityState}</p>
                          <p className="text-xs text-neutral-400 leading-relaxed font-sans pt-1">
                            {loc.description}
                          </p>
                        </div>
                      </div>

                      <div className="p-6 pt-0 border-t border-neutral-850 mt-4 text-left">
                        <div className="flex justify-between items-center text-[10.5px] font-mono hover:text-white transition-colors">
                          <button
                            onClick={() => {
                              setActivePage(loc.id);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="text-amber-500 hover:text-amber-400 font-bold uppercase tracking-widest"
                          >
                            Explore Menus & Map
                          </button>
                          <ChevronRight className="w-4 h-4 text-amber-500 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>

            {/* 6. Rewards segment: Join Circle with summary list */}
            <section className="py-24 bg-neutral-950">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-gradient-to-r from-neutral-900 to-neutral-850 border border-neutral-800 rounded-3xl p-8 sm:p-14 text-left">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    
                    <div className="lg:col-span-6 space-y-6">
                      <div className="bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full inline-flex items-center space-x-2 text-amber-400 font-mono text-[10px] uppercase font-bold tracking-widest">
                        <Gift className="w-3.5 h-3.5" />
                        <span>Loyalty benefits</span>
                      </div>

                      <h2 className="text-3xl sm:text-4.5xl font-serif font-black text-white uppercase leading-tight">
                        {REWARDS_DEETS.title}
                      </h2>

                      <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans max-w-md">
                        Treating yourself to legendary mesquite-broiled steaks should yield excellent benefits. Elevate your dinners by signing up for our privileged Circle.
                      </p>

                      <div className="pt-2">
                        <button
                          onClick={() => {
                            const footerSubInput = document.getElementById("rf-footer");
                            if (footerSubInput) footerSubInput.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold font-sans text-xs uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer"
                        >
                          Join circles Now
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="bg-neutral-950/60 border border-neutral-800 rounded-2xl p-5 sm:p-8 space-y-4">
                        <span className="text-[10px] font-mono tracking-widest text-[#d97706] uppercase font-bold border-b border-neutral-900 pb-2 block">
                          Circle Card Perks:
                        </span>
                        
                        <div className="space-y-3">
                          {REWARDS_DEETS.perks.map((perk, i) => (
                            <div key={i} className="flex items-start space-x-3 text-xs text-neutral-300 font-sans">
                              <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                              <span>{perk}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </section>

          </div>
        ) : (
          renderPageContent()
        )}
      </main>

      {/* Global Interactive Footer */}
      <Footer
        onPageChange={setActivePage}
        onOpenReservation={handleOpenReservation}
      />

      {/* Global Booking Dialog */}
      <ReservationModal
        isOpen={reserveOpen}
        onClose={() => setReserveOpen(false)}
        initialLocation={prefilledLoc}
      />

    </div>
  );
}
