/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId =
  | "home"
  | "downtown-austin"
  | "stonelake-austin"
  | "scottsdale"
  | "private-dining"
  | "our-story"
  | "contact";

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  tags?: string[]; // e.g. ["GF", "Signature", "Spicy"]
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

export interface RestaurantLocation {
  id: PageId;
  name: string;
  shortName: string;
  address: string;
  cityState: string;
  phone: string;
  hours: {
    days: string;
    time: string;
  }[];
  mapUrl: string;
  embedMapUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  capacityPrivateDining: string;
  description: string;
  imageUrl: string;
}

export interface ReservationRequest {
  location: string;
  date: string;
  time: string;
  guests: number;
  name: string;
  email: string;
  phone: string;
  specialRequests?: string;
}

export interface EventInquiryRequest {
  location: string;
  eventName: string;
  eventType: string; // e.g., Corporate, Wedding, Birthday
  date: string;
  guests: number;
  name: string;
  email: string;
  phone: string;
  notes?: string;
}
