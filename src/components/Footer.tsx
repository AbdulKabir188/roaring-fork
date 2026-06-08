/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { PageId } from "../types";
import { Flame, Mail, MapPin, Phone, ExternalLink, Calendar, Check, Award } from "lucide-react";
import { LOCATIONS } from "../data";

interface FooterProps {
  onPageChange: (page: PageId) => void;
  onOpenReservation: (preferredLocation?: string) => void;
}

export default function Footer({ onPageChange, onOpenReservation }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setErrorMsg("");
    setSubscribed(true);
    setEmail("");
    setTimeout(() => {
      setSubscribed(false);
    }, 6000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="rf-footer" className="bg-neutral-950 border-t border-neutral-900 pt-16 pb-8 text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Banner Row: Newsletter Subscription */}
        <div className="bg-neutral-900/60 border border-neutral-800/80 rounded-2xl p-6 sm:p-10 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-md text-center lg:text-left">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-wide">
              Join the Fire Circle
            </h3>
            <p className="text-sm mt-2 text-neutral-400">
              Subscribe to receive exclusive event invitations, dynamic seasonal wood-fired chef menu reveals, and chef commentary from Roaring Fork.
            </p>
          </div>
          
          <div className="w-full max-w-md">
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-neutral-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-neutral-950/80 border border-neutral-800 rounded-xl py-3 pl-11 pr-4 text-xs font-sans text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500 transition-colors"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-400 hover:text-neutral-950 text-neutral-950 rounded-xl font-bold font-sans text-xs uppercase tracking-wider transition-all cursor-pointer flex-shrink-0"
                >
                  Subscribe
                </button>
              </form>
            ) : (
              <div className="bg-amber-950/20 border border-amber-500/40 text-amber-300 rounded-xl p-4 flex items-center space-x-3 text-sm">
                <Check className="w-5 h-5 flex-shrink-0 text-amber-400" />
                <p>Welcome! Check your inbox soon for your exclusive flame appetizer invite.</p>
              </div>
            )}
            {errorMsg && <p className="text-xs text-red-400 mt-2 ml-1">{errorMsg}</p>}
          </div>
        </div>

        {/* Main Grid: 4 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Rewards details */}
          <div className="flex flex-col space-y-5">
            <div className="flex items-center space-x-3">
              <div className="bg-amber-500 text-neutral-950 p-2 rounded-md">
                <Flame className="w-5 h-5 fill-neutral-950" />
              </div>
              <span className="text-xl font-serif font-bold uppercase tracking-wide text-white">
                Roaring Fork
              </span>
            </div>
            
            <p className="text-xs leading-relaxed text-neutral-400">
              Serving our guests legendary American Western cooking over open wood fire. Every bite represents a harmonious alignment of rugged frontier techniques and culinary refinement.
            </p>

            <div className="pt-3 flex items-center space-x-2">
              <Award className="w-5 h-5 text-amber-500" />
              <div className="text-left">
                <span className="block text-[11px] font-bold text-white uppercase tracking-wider">
                  RF Loyalty Club
                </span>
                <span className="block text-[10px] text-neutral-500">
                  Earn rewards on every open-fire steak.
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Our Saloon Locations */}
          <div>
            <h4 className="font-serif font-bold text-sm tracking-wider uppercase text-white mb-6 border-b border-neutral-900 pb-2">
              Our Locations
            </h4>
            <div className="space-y-4">
              {LOCATIONS.map((loc) => (
                <div key={loc.id} className="text-xs">
                  <button
                    onClick={() => {
                      onPageChange(loc.id);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="font-semibold text-white hover:text-amber-400 font-sans transition-colors block text-left"
                  >
                    {loc.name}
                  </button>
                  <p className="text-neutral-500 text-[11px] mt-0.5">{loc.address}, {loc.cityState}</p>
                  <a
                    href={`tel:${loc.phone}`}
                    className="inline-flex items-center text-amber-500/80 hover:text-amber-400 text-[10px] mt-1 pr-3"
                  >
                    <Phone className="w-3 h-3 mr-1" />
                    {loc.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Navigation Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-sm tracking-wider uppercase text-white mb-6 border-b border-neutral-900 pb-2">
              Bistro Links
            </h4>
            <nav className="flex flex-col space-y-3 text-xs">
              <button
                onClick={() => { onPageChange("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="text-left text-neutral-400 hover:text-amber-400 font-medium transition-colors"
              >
                Home Kitchen
              </button>
              <button
                onClick={() => { onPageChange("our-story"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="text-left text-neutral-400 hover:text-amber-400 font-medium transition-colors"
              >
                Our Heritage Story
              </button>
              <button
                onClick={() => { onPageChange("private-dining"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="text-left text-neutral-400 hover:text-amber-400 font-medium transition-colors"
              >
                Private Dining Spaces
              </button>
              <button
                onClick={() => { onPageChange("contact"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="text-left text-neutral-400 hover:text-amber-400 font-medium transition-colors"
              >
                Contact & saloons Summary
              </button>
              <button
                onClick={() => onOpenReservation()}
                className="text-left text-amber-500 hover:text-amber-400 font-bold transition-colors flex items-center space-x-1"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Reserve a Table Online</span>
              </button>
            </nav>
          </div>

          {/* Column 4: Experience / Social / Hours Summary */}
          <div>
            <h4 className="font-serif font-bold text-sm tracking-wider uppercase text-white mb-6 border-b border-neutral-900 pb-2">
              Dining Ambiance
            </h4>
            <p className="text-xs leading-relaxed text-neutral-400 mb-4">
              Senses are aroused by robust open fires, hand-cut wood cords, custom leather seats, and historic iron structures. Perfect for both casual dinners and corporate gatherings.
            </p>
            <div className="border border-neutral-800 rounded-xl p-3 bg-neutral-950/40 text-[11px] space-y-1">
              <span className="block font-semibold text-neutral-300">Reservations Highly Recommended</span>
              <span className="block text-neutral-500">Walk-ins accepted in our active wood-bar saloons.</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row items-center justify-between text-xs gap-4">
          <p className="text-neutral-500 text-center md:text-left">
            &copy; {currentYear} Roaring Fork. All rights reserved. Built for discerning epicureans.
          </p>
          <div className="flex space-x-6 text-neutral-500">
            <button className="hover:text-amber-400 transition-colors">Privacy Policy</button>
            <button className="hover:text-amber-400 transition-colors">Accessibility Statement</button>
            <button className="hover:text-amber-400 transition-colors">Terms of Service</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
