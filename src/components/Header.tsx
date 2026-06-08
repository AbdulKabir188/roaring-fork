/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { PageId } from "../types";
import { Flame, Menu, X, Calendar, ChevronDown, MapPin } from "lucide-react";
import { LOCATIONS } from "../data";

interface HeaderProps {
  activePage: PageId;
  onPageChange: (page: PageId) => void;
  onOpenReservation: (preferredLocation?: string) => void;
}

export default function Header({ activePage, onPageChange, onOpenReservation }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "our-story", label: "Our Story" },
    { id: "private-dining", label: "Private Dining & Events" },
    { id: "contact", label: "Contact Us" },
  ];

  const handleNavClick = (pageId: PageId) => {
    onPageChange(pageId);
    setMobileMenuOpen(false);
    setLocationDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeLoc = LOCATIONS.find((loc) => loc.id === activePage);

  return (
    <header
      id="rf-header"
      className={`fixed top-0 left-0 w-full z-100 transition-all duration-300 ${
        scrolled
          ? "bg-neutral-950/95 backdrop-blur-md shadow-lg border-b border-neutral-800/60 py-2.5"
          : "bg-neutral-950/60 backdrop-blur-sm border-b border-white/5 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* Logo / Brand */}
          <button
            id="rf-logo-btn"
            onClick={() => handleNavClick("home")}
            className="flex items-center space-x-3 group text-left focus:outline-none"
          >
            <div className="bg-amber-500 text-neutral-950 p-2 rounded-md transition-transform group-hover:scale-105">
              <Flame className="w-5 h-5 fill-neutral-950" />
            </div>
            <div>
              <span className="block text-xl font-heading tracking-wide uppercase font-serif text-white leading-tight">
                Roaring Fork
              </span>
              <span className="block text-[9px] font-mono tracking-[0.25em] text-amber-500 uppercase">
                Wood-Fired Bistro
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`nav-${link.id}`}
                onClick={() => handleNavClick(link.id as PageId)}
                className={`text-sm tracking-wider uppercase font-sans font-medium hover:text-amber-400 transition-colors py-2 relative ${
                  activePage === link.id ? "text-amber-500" : "text-neutral-300"
                }`}
              >
                {link.label}
                {activePage === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-500 rounded-full" />
                )}
              </button>
            ))}

            {/* Locations Dropdown Trigger */}
            <div className="relative">
              <button
                id="nav-locations-dropdown"
                onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
                className={`flex items-center space-x-1.5 text-sm tracking-wider uppercase font-sans font-medium hover:text-amber-400 transition-colors py-2 ${
                  ["downtown-austin", "stonelake-austin", "scottsdale"].includes(activePage)
                    ? "text-amber-500"
                    : "text-neutral-300"
                }`}
              >
                <span>Locations</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${locationDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Locations Dropdown Menu */}
              {locationDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setLocationDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2.5 w-60 rounded-xl bg-neutral-900 border border-neutral-800 shadow-2xl p-2 z-20 animate-fade-in">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 px-3 py-1 border-b border-neutral-800 mb-1">
                      Explore Saloons
                    </p>
                    {LOCATIONS.map((loc) => (
                      <button
                        key={loc.id}
                        id={`loc-drop-${loc.id}`}
                        onClick={() => handleNavClick(loc.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-lg text-xs leading-relaxed transition-colors flex items-start space-x-2.5 hover:bg-neutral-800/80 group ${
                          activePage === loc.id ? "bg-amber-950/30 text-amber-400" : "text-neutral-300 hover:text-white"
                        }`}
                      >
                        <MapPin className="w-4 h-4 flex-shrink-0 text-amber-500/70 group-hover:text-amber-400 mt-0.5" />
                        <div>
                          <p className="font-sans font-semibold tracking-wide">{loc.name}</p>
                          <p className="text-[10px] text-neutral-400 group-hover:text-neutral-300 mt-0.5">{loc.address}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </nav>

          {/* Reservation Button & Burger Trigger */}
          <div className="flex items-center space-x-4">
            <button
              id="header-reserve-btn"
              onClick={() => onOpenReservation(activeLoc ? activeLoc.name : undefined)}
              className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-neutral-950 rounded-full font-sans font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-950/30 transition-all duration-300 focus:outline-none hover:-translate-y-0.5 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book A Table</span>
            </button>

            {/* Mobile Menu Icon */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-neutral-400 hover:text-white hover:bg-neutral-900 rounded-lg transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div id="mobile-menu-overlay" className="lg:hidden fixed inset-y-0 right-0 w-full max-w-xs bg-neutral-950 border-l border-neutral-900 z-150 p-6 flex flex-col shadow-2xl animate-slide-in">
          <div className="flex items-center justify-between border-b border-neutral-900 pb-5 mb-6">
            <div className="flex items-center space-x-2.5">
              <Flame className="w-5 h-5 text-amber-500 fill-amber-500" />
              <span className="font-serif text-lg tracking-wide uppercase text-white font-bold">
                Roaring Fork
              </span>
            </div>
            <button
              id="mobile-menu-close"
              onClick={() => setMobileMenuOpen(false)}
              className="text-neutral-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 flex flex-col space-y-4">
            <p className="text-[10px] font-mono tracking-widest text-[#d97706]/70 uppercase font-semibold">
              Bistro Menu
            </p>
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`mobile-nav-${link.id}`}
                onClick={() => handleNavClick(link.id as PageId)}
                className={`text-left text-base font-sans font-medium tracking-wide py-1.5 transition-colors ${
                  activePage === link.id ? "text-amber-500 ps-1 border-l-2 border-amber-500" : "text-neutral-300 hover:text-white"
                }`}
              >
                {link.label}
              </button>
            ))}

            <p className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase font-semibold pt-4 border-t border-neutral-900">
              Our Locations
            </p>
            {LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                id={`mobile-nav-${loc.id}`}
                onClick={() => handleNavClick(loc.id)}
                className={`text-left text-sm py-1 font-sans transition-colors ${
                  activePage === loc.id ? "text-amber-400 font-semibold" : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {loc.name}
              </button>
            ))}
          </div>

          <div className="border-t border-neutral-900 pt-6 mt-auto">
            <button
              id="mobile-reserve-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation(activeLoc ? activeLoc.name : undefined);
              }}
              className="w-full flex items-center justify-center space-x-2 py-3 bg-amber-500 hover:bg-amber-400 text-neutral-950 rounded-xl font-bold font-sans text-xs uppercase tracking-wider transition-all shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserve A Table</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
