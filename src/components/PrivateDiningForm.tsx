/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Check, Flame, Mail, Phone, Calendar, Users, Briefcase, ChevronRight } from "lucide-react";

export default function PrivateDiningForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    location: "Downtown Austin",
    eventName: "",
    eventType: "Corporate Dinner",
    date: new Date(Date.now() + 604800000).toISOString().split("T")[0], // 1 week from now
    guests: 20,
    name: "",
    email: "",
    phone: "",
    notes: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const locationOptions = ["Downtown Austin", "Stonelake Austin", "Scottsdale, Arizona"];
  const eventTypes = ["Corporate Gathering", "Wedding Celebration", "Family Rehearsal Dinner", "Birthday Party", "Holiday Banquet", "Other Special Event"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.eventName.trim()) newErrors.eventName = "Event moniker is required (e.g., Smith Anniversary).";
    if (!formData.name.trim()) newErrors.name = "Coordinator name is required.";
    if (!formData.email.trim() || !formData.email.includes("@")) newErrors.email = "Please supply a valid contact email.";
    if (!formData.phone.trim() || formData.phone.length < 10) newErrors.phone = "Phone number is required for coordination.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div id="private-inquiry-success" className="bg-neutral-900 border border-amber-500/20 rounded-2xl p-8 sm:p-12 text-center max-w-xl mx-auto space-y-5 shadow-2xl animate-fade-in">
        <div className="w-16 h-16 bg-amber-500/10 border-2 border-amber-500 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-2">
          <Check className="w-8 h-8" />
        </div>
        
        <h3 className="font-serif text-2xl font-bold tracking-wide text-white uppercase">
          Inquiry Logged!
        </h3>
        
        <p className="text-sm text-neutral-400 leading-relaxed">
          Sincere thanks, <span className="text-white font-bold">{formData.name}</span>! Your request for <span className="text-white italic">"{formData.eventName}"</span> has been captured. Our Private Dining Event specialist at the <span className="text-white font-semibold">{formData.location}</span> saloon will contact you via phone or email within 24 business hours.
        </p>

        <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-xs space-y-2.5 text-left font-sans">
          <span className="block font-mono tracking-widest text-[#d97706] uppercase text-[9.5px] border-b border-neutral-800 pb-1.5 font-bold">
            Draft Spec Sheet
          </span>
          <div className="flex justify-between">
            <span className="text-neutral-500">Location selected:</span>
            <span className="text-white font-semibold">{formData.location}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Occasion Category:</span>
            <span className="text-white font-semibold">{formData.eventType}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Target Date:</span>
            <span className="text-white font-semibold">{formData.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Expected Attendance:</span>
            <span className="text-white font-semibold">{formData.guests} Guests</span>
          </div>
        </div>

        <div className="pt-4">
          <button
            onClick={() => {
              setFormData({
                location: "Downtown Austin",
                eventName: "",
                eventType: "Corporate Dinner",
                date: new Date(Date.now() + 604800000).toISOString().split("T")[0],
                guests: 20,
                name: "",
                email: "",
                phone: "",
                notes: ""
              });
              setSubmitted(false);
            }}
            className="px-6 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl font-bold font-sans text-xs uppercase tracking-wider transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form id="private-dining-inquiry-form" onSubmit={handleSubmit} className="bg-neutral-900 border border-neutral-850 rounded-2xl p-6 sm:p-10 shadow-2xl space-y-6 text-left max-w-2xl mx-auto">
      <div className="border-b border-neutral-800 pb-4 mb-4">
        <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wide">
          Plan Your Event
        </h3>
        <p className="text-xs text-neutral-400 mt-1">
          Complete this secure sheet to request room layouts, coordinate customizable preset menus, and allocate custom dates.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        
        {/* Location selection */}
        <div>
          <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-widest mb-1.5">
            Select Saloon
          </label>
          <select
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-3 text-xs text-white focus:outline-none focus:border-amber-500 cursor-pointer"
          >
            {locationOptions.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        {/* Event Classification */}
        <div>
          <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-widest mb-1.5">
            Gathering Category
          </label>
          <select
            value={formData.eventType}
            onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-3 text-xs text-white focus:outline-none focus:border-amber-500 cursor-pointer"
          >
            {eventTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        
        {/* Event Title */}
        <div>
          <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-widest mb-1.5">
            Event Monker / Company
          </label>
          <input
            type="text"
            placeholder="E.g., IBM Executive Quarterly Gala"
            value={formData.eventName}
            onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
          />
          {errors.eventName && <p className="text-red-400 text-[11px] mt-1">{errors.eventName}</p>}
        </div>

        {/* Expected Guest Count */}
        <div>
          <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-widest mb-1.5">
            Expected Attendance ({formData.guests} Guests)
          </label>
          <div className="flex items-center space-x-3 mt-2">
            <input
              type="range"
              min={10}
              max={250}
              step={5}
              value={formData.guests}
              onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
              className="flex-1 accent-amber-500 h-1.5 bg-neutral-950 rounded-lg cursor-pointer"
            />
            <span className="font-mono text-xs font-bold text-amber-500 px-2 py-1 bg-neutral-950 border border-neutral-800 rounded-md">
              {formData.guests}
            </span>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        
        {/* Target Date */}
        <div className="sm:col-span-1">
          <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-widest mb-1.5">
            Target Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3 pl-9 pr-3 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {/* Coordinator Name */}
        <div className="sm:col-span-2">
          <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-widest mb-1.5">
            Contact Name
          </label>
          <input
            type="text"
            placeholder="Jane Smith"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
          />
          {errors.name && <p className="text-red-400 text-[11px] mt-1">{errors.name}</p>}
        </div>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        
        {/* Email Address */}
        <div>
          <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-widest mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="email"
              placeholder="jane.smith@corporate.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3 pl-10 pr-3.5 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>
          {errors.email && <p className="text-red-400 text-[11px] mt-1">{errors.email}</p>}
        </div>

        {/* Contact Phone */}
        <div>
          <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-widest mb-1.5">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="tel"
              placeholder="(512) 555-4800"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3 pl-10 pr-3.5 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>
          {errors.phone && <p className="text-red-400 text-[11px] mt-1">{errors.phone}</p>}
        </div>

      </div>

      {/* Special Requests */}
      <div>
        <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-widest mb-1.5">
          Special Notes & Meal Specifications
        </label>
        <textarea
          placeholder="Please list any specific setup demands (projector setups, microphones, long U-shape table arrangements) or preset bar restrictions..."
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          rows={3}
          className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-3 text-xs text-white focus:outline-none focus:border-amber-500 resize-none"
        />
      </div>

      <div className="pt-4 flex justify-end">
        <button
          type="submit"
          id="event-submit-btn"
          className="w-full sm:w-auto px-10 py-3.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold font-sans text-xs uppercase tracking-widest rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center space-x-2"
        >
          <span>Submit Event Inquiry</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
