/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { X, Calendar, Users, Clock, Flame, Check, MapPin, ClipboardList } from "lucide-react";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialLocation?: string;
}

export default function ReservationModal({ isOpen, onClose, initialLocation }: ReservationModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    location: initialLocation || "Downtown Austin",
    date: new Date(Date.now() + 86400000).toISOString().split("T")[0], // Tomorrow
    time: "7:00 PM",
    guests: 2,
    name: "",
    email: "",
    phone: "",
    specialRequests: ""
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confCode, setConfCode] = useState("");

  if (!isOpen) return null;

  const locationsList = ["Downtown Austin", "Stonelake Austin", "Scottsdale, Arizona"];
  const timesList = [
    "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "5:00 PM",
    "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM",
    "8:30 PM", "9:00 PM", "9:30 PM"
  ];

  const handleNextStep = () => {
    const newErrors: Record<string, string> = {};
    if (step === 1) {
      if (!formData.location) newErrors.location = "Please select a saloon location.";
      if (!formData.date) newErrors.date = "Please select a booking date.";
      if (!formData.time) newErrors.time = "Please pick a preferred dinner hour.";
    } else if (step === 2) {
      if (!formData.name.trim()) newErrors.name = "Full name is required for verification.";
      if (!formData.email.trim() || !formData.email.includes("@")) newErrors.email = "Please give a valid contact email.";
      if (!formData.phone.trim() || formData.phone.length < 10) newErrors.phone = "Valid telephone is required for confirmations.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    if (step === 2) {
      // Complete! Generate a random confirmation code
      const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
      let code = "RF-";
      for (let i = 0; i < 5; i++) {
        code += characters.charAt(Math.floor(Math.random() * characters.length));
      }
      setConfCode(code);
      setStep(3);
    } else {
      setStep(step + 1);
    }
  };

  const handleBackStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div id="reservation-modal" className="fixed inset-0 z-200 flex items-center justify-center p-4">
      {/* Black glass Backdrop overlay */}
      <div className="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl z-10 animate-scale-in">
        
        {/* Banner/Header */}
        <div className="relative h-24 bg-gradient-to-r from-amber-950 to-neutral-900 p-6 flex items-center justify-between border-b border-neutral-800">
          <div className="flex items-center space-x-3">
            <div className="bg-amber-500 text-neutral-950 p-1.5 rounded-md">
              <Flame className="w-4 h-4 fill-neutral-950" />
            </div>
            <div>
              <h3 className="font-serif text-lg tracking-wide text-white font-bold uppercase">
                Reserve your Table
              </h3>
              <p className="text-[10px] font-mono tracking-widest text-amber-500 uppercase">
                Wood-Fired experience awaits
              </p>
            </div>
          </div>
          <button
            id="close-reservation-modal"
            onClick={onClose}
            className="text-neutral-400 hover:text-white hover:bg-neutral-800/80 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Steps indicator bar */}
        {step < 3 && (
          <div className="flex items-center justify-between px-6 py-3 bg-neutral-950/50 border-b border-neutral-800 text-[11px] font-mono uppercase tracking-wider text-neutral-500">
            <span className={step === 1 ? "text-amber-500 font-bold" : "text-neutral-400"}>
              1. Dinner Settings
            </span>
            <span className="w-10 h-px bg-neutral-800" />
            <span className={step === 2 ? "text-amber-500 font-bold" : ""}>
              2. Guest Identification
            </span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6">
          {step === 1 && (
            <div className="space-y-4">
              {/* Location Select */}
              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-widest mb-1.5">
                  Select Location
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {locationsList.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setFormData({ ...formData, location: loc })}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-xs text-left transition-all ${
                        formData.location === loc
                          ? "bg-amber-950/20 border-amber-500 text-amber-400 font-semibold"
                          : "bg-neutral-950 border-neutral-800 text-neutral-300 hover:bg-neutral-800/50"
                      }`}
                    >
                      <span className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-amber-500/70" />
                        <span>{loc}</span>
                      </span>
                      {formData.location === loc && <span className="w-2 h-2 rounded-full bg-amber-500" />}
                    </button>
                  ))}
                </div>
                {errors.location && <p className="text-red-400 text-xs mt-1">{errors.location}</p>}
              </div>

              {/* Guests Selector */}
              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-widest mb-1.5">
                  Number of Guests ({formData.guests})
                </label>
                <div className="flex items-center space-x-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setFormData({ ...formData, guests: num })}
                      className={`flex-1 aspect-square flex items-center justify-center text-xs font-mono rounded-lg border transition-colors ${
                        formData.guests === num
                          ? "bg-amber-500 border-amber-500 text-neutral-950 font-bold"
                          : "bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-white"
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const ans = prompt("Enter guest size (9-20 guests):", "10");
                      if (ans && !isNaN(Number(ans))) {
                        setFormData({ ...formData, guests: Number(ans) });
                      }
                    }}
                    className={`flex-1 aspect-square flex items-center justify-center text-[10px] font-mono rounded-lg border leading-tight ${
                      formData.guests > 8
                        ? "bg-amber-500 border-amber-500 text-neutral-950 font-bold"
                        : "bg-neutral-950 border-neutral-800 text-neutral-400"
                    }`}
                  >
                    {formData.guests > 8 ? `${formData.guests}+` : "9+"}
                  </button>
                </div>
              </div>

              {/* Date & Time Picker */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-widest mb-1.5">
                    Choose Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-neutral-950 text-xs text-white border border-neutral-800 rounded-xl py-2.5 pl-9 pr-3 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                  {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-widest mb-1.5">
                    Preferred Time
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full bg-neutral-950 text-xs text-white border border-neutral-800 rounded-xl py-2.5 pl-9 pr-3 focus:outline-none focus:border-amber-500 transition-colors cursor-pointer appearance-none"
                    >
                      {timesList.map((tm) => (
                        <option key={tm} value={tm} className="bg-neutral-900 text-white">
                          {tm}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="bg-neutral-950/40 border border-neutral-800 rounded-xl p-3 mb-4 text-xs font-sans text-neutral-400 flex items-start space-x-2">
                <ClipboardList className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-neutral-200">Table Request:</span> {formData.location} for {formData.guests} guests on {formData.date} at {formData.time}.
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-widest mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-neutral-950 text-xs text-white border border-neutral-800 rounded-xl py-2.5 px-3.5 focus:outline-none focus:border-amber-500 transition-colors"
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-widest mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-neutral-950 text-xs text-white border border-neutral-800 rounded-xl py-2.5 px-3.5 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-widest mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="(512) 555-0199"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-neutral-950 text-xs text-white border border-neutral-800 rounded-xl py-2.5 px-3.5 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-widest mb-1.5">
                  Dietary Preferences / Special Requests
                </label>
                <textarea
                  placeholder="E.g., high chair needed, celebrate birthday, dietary allergies request..."
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  rows={2}
                  className="w-full bg-neutral-950 text-xs text-white border border-neutral-800 rounded-xl py-2.5 px-3.5 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-6 px-4 space-y-4 animate-fade-in">
              <div className="w-16 h-16 bg-amber-500/10 border-2 border-amber-500 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-2">
                <Check className="w-8 h-8" />
              </div>
              
              <h4 className="font-serif text-2xl font-bold tracking-wide text-white">
                Booking Completed!
              </h4>
              
              <p className="text-sm text-neutral-400 leading-relaxed max-w-sm mx-auto">
                Thank you, <span className="text-white font-bold">{formData.name}</span>. We successfully registered your private table reservation request and dispatched your confirmation slip.
              </p>

              <div className="bg-neutral-950 border border-neutral-800 max-w-sm mx-auto rounded-xl p-4 text-xs space-y-2 mt-4 text-left font-sans">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Confirmation Code:</span>
                  <span className="font-mono font-bold text-amber-500 text-sm tracking-widest">{confCode}</span>
                </div>
                <div className="flex justify-between border-t border-neutral-800 pt-2 mt-1">
                  <span className="text-neutral-500">Saloon Site:</span>
                  <span className="text-white font-semibold">{formData.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Date & Time:</span>
                  <span className="text-white font-semibold">{formData.date} at {formData.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Party Size:</span>
                  <span className="text-white font-semibold">{formData.guests} Guest{formData.guests > 1 ? "s" : ""}</span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  id="reservation-finish-btn"
                  onClick={() => {
                    setStep(1);
                    onClose();
                  }}
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold font-sans text-xs uppercase tracking-wider rounded-xl transition-all"
                >
                  Return to Saloon
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        {step < 3 && (
          <div className="px-6 py-4 bg-neutral-950 border-t border-neutral-800 flex items-center justify-between">
            <button
              type="button"
              id="reservation-back-btn"
              onClick={handleBackStep}
              className={`text-xs uppercase font-sans font-bold tracking-wider transition-opacity ${
                step === 1 ? "opacity-0 pointer-events-none" : "text-neutral-400 hover:text-white"
              }`}
            >
              Back
            </button>
            <button
              type="button"
              id="reservation-next-btn"
              onClick={handleNextStep}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold font-sans text-xs uppercase tracking-wider rounded-xl transition-all"
            >
              {step === 1 ? "Choose Table Info" : "Verify & Reserve"}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
