/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RestaurantLocation, MenuSection } from "./types";

// Premium Unsplash images matching the specific aesthetic of Roaring Fork
export const ASSETS = {
  heroHome: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1600", // open-fire grill
  heroDowntown: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=1600", // urban industrial brick interior
  heroStonelake: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1600", // bistro patio overlooking lake
  heroScottsdale: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1600", // warm clay brick, Southwestern touch
  heroPrivate: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=1600", // elegant candlelit long tables
  heroStory: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1600", // chef operating the flame
  heroContact: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1600", // cocktails bar look
  
  // Food items
  steak: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&q=80&w=800",
  salmon: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800",
  guacamole: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=800",
  chicken: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=800",
  margarita: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=800",
  ambianceFire: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800",
  sunsetDesert: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1200",
  waterfront: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800",
};

export const LOCATIONS: RestaurantLocation[] = [
  {
    id: "downtown-austin",
    name: "Downtown Austin",
    shortName: "Downtown Austin",
    address: "701 Congress Avenue",
    cityState: "Austin, TX 78701",
    phone: "512-583-0000",
    hours: [
      { days: "Mon - Thu", time: "11:30 AM - 10:00 PM" },
      { days: "Fri", time: "11:30 AM - 11:00 PM" },
      { days: "Sat", time: "4:00 PM - 11:00 PM" },
      { days: "Sun", time: "4:00 PM - 9:00 PM" },
      { days: "Happy Hour (Mon - Fri)", time: "4:00 PM - 6:00 PM (Bar Only)" }
    ],
    mapUrl: "https://maps.google.com/?q=701+Congress+Ave,+Austin,+TX+78701",
    embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3440.7516942861007!2d-97.74411642347101!3d30.269784308404505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b508f7aa67eb%3A0xc3fec3f11bc0ebfe!2s701%20Congress%20Ave.%2C%20Austin%2C%20TX%2078701!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus",
    coordinates: { lat: 30.2698, lng: -97.7418 },
    capacityPrivateDining: "Up to 80 Guests (Seated) | 120 (Reception)",
    description: "Located in the historic head of Congress Avenue within walking distance of the State Capitol, Paramount Theatre, and downtown hotels. Experience high-energy brick walls, rugged timbers, and custom wood-fired grillwork.",
    imageUrl: ASSETS.heroDowntown
  },
  {
    id: "stonelake-austin",
    name: "Stonelake Austin",
    shortName: "Austin Stonelake",
    address: "10850 Stonelake Blvd",
    cityState: "Austin, TX 78759",
    phone: "512-342-2700",
    hours: [
      { days: "Mon - Thu", time: "11:00 AM - 10:00 PM" },
      { days: "Fri", time: "11:00 AM - 11:00 PM" },
      { days: "Sat", time: "3:00 PM - 11:00 PM" },
      { days: "Sun", time: "3:00 PM - 9:00 PM" },
      { days: "Happy Hour (Daily)", time: "4:00 PM - 6:30 PM (Bar & Patio)" }
    ],
    mapUrl: "https://maps.google.com/?q=10850+Stonelake+Blvd,+Austin,+TX+78759",
    embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3435.586119864273!2d-97.7440186234676!3d30.39110480112818!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644cc79fbaf52ad%3A0xa10619ea911e89b4!2s10850%20Stonelake%20Blvd%2C%20Austin%2C%20TX%2078759!5e0!3m2!1sen!2sus!4v1700000000001!5m2!1sen!2sus",
    coordinates: { lat: 30.3911, lng: -97.7410 },
    capacityPrivateDining: "Up to 110 Guests (Lakeside Room) | 40 (Boardroom)",
    description: "Nestled in North Austin, Stonelake offers beautiful waterfront views, a spacious outdoor lakeside patio with cozy fire pits, and an immersive dining room that merges classic Texas lodge comfort with modern elegance.",
    imageUrl: ASSETS.heroStonelake
  },
  {
    id: "scottsdale",
    name: "Scottsdale, Arizona",
    shortName: "Scottsdale",
    address: "4800 N Scottsdale Rd",
    cityState: "Scottsdale, AZ 85251",
    phone: "480-947-0795",
    hours: [
      { days: "Mon - Thu", time: "4:00 PM - 10:00 PM" },
      { days: "Fri - Sat", time: "4:00 PM - 11:00 PM" },
      { days: "Sun", time: "4:00 PM - 9:00 PM" },
      { days: "Happy Hour (Mon - Sat)", time: "4:00 PM - 6:00 PM (Bar Only)" }
    ],
    mapUrl: "https://maps.google.com/?q=4800+N+Scottsdale+Rd,+Scottsdale,+AZ+85251",
    embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3327.9793134107567!2d-111.92873462340327!3d33.50202652674405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b0bd6eef700ff%3A0x6b1cfb368735df6f!2s4800%20N%20Scottsdale%20Rd%2C%20Scottsdale%2C%20AZ%2085251!5e0!3m2!1sen!2sus!4v1700000000002!5m2!1sen!2sus",
    coordinates: { lat: 33.5020, lng: -111.9262 },
    capacityPrivateDining: "Up to 140 Guests (Grand Canyon Room) | 30 (Wine Room)",
    description: "Located in the heart of Old Town Scottsdale at the Promenade. Blends rugged Arizona character with elegant ranch lodge interiors. Admire our signature open flames as they construct stunning rustic dishes.",
    imageUrl: ASSETS.heroScottsdale
  }
];

export const MENUS_BY_LOCATION: Record<string, Record<string, MenuSection[]>> = {
  "downtown-austin": {
    Lunch: [
      {
        title: "Cold Starters",
        items: [
          { id: "dtl-1", name: "Wood-Fired Guacamole", price: "14", description: "Rich, mashed avocados with charred jalapenos, freshly squezed lime, cotija crust, and served with custom sea-salted chips.", tags: ["GF", "Signature"] },
          { id: "dtl-2", name: "Chilled Crab Dip", price: "18", description: "Lump blue crab meat folded with cream cheese, fresh dill, green onions, and crispy house pita crackers." }
        ]
      },
      {
        title: "Soups & Greens",
        items: [
          { id: "dtl-3", name: "Tortilla Soup", price: "10", description: "Rich rotisserie broth, hand-pulled chicken breast, fresh avocado pieces, monterey jack, and cilantro crispy tortilla strips.", tags: ["Signature"] },
          { id: "dtl-4", name: "Roaring Fork Cobb", price: "18", description: "Smoked turkey, fire-roasted sweet corn, avocado, black beans, hardboiled egg, smoked gouda, with dynamic honey-lime vinaigrette.", tags: ["GF"] }
        ]
      },
      {
        title: "Sandwiches & Spit-Roasted Specialties",
        items: [
          { id: "dtl-5", name: "The Spit-Roasted Pork Sandwich", price: "16", description: "Slow wood-roasted pork shoulders hand-pulled and coated in smoky hickory BBQ, loaded with pickled red onions on a brioche bun.", tags: ["Signature"] },
          { id: "dtl-6", name: "Big Ass Burger", price: "18", description: "1/2 lb of custom ground chuck grilled over open mesquite coal, melted white cheddar, house-cured bacon, roasted poblano strip, dynamic fries.", tags: ["Signature", "Spicy"] },
          { id: "dtl-7", name: "Fish Tacos", price: "18", description: "Wood-grilled whitefish dressed in lime-cilantro cabbage slaw, pickled radish, and chipotle crema over soft corn tortillas.", tags: ["GF"] }
        ]
      }
    ],
    Dinner: [
      {
        title: "Starters to Share",
        items: [
          { id: "dtd-1", name: "Wood-Fired Guacamole", price: "14", description: "Avocados char-blended with wood-grilled peppers, fresh lime, cotija, and house tortilla chips.", tags: ["GF", "Signature"] },
          { id: "dtd-2", name: "Spit-Roasted Pork Tamales", price: "15", description: "Steamed masa stuffed with hand-pulled salsa verde pork, topped with green chili sauce and pepper jack cheese.", tags: ["Signature", "Spicy"] },
          { id: "dtd-3", name: "Hot Jumbo Lump Crab Cakes", price: "21", description: "Pan-seared jumbo lump blue crab backed by a creole grain-mustard cream and dressed in micro herb frisee salad." }
        ]
      },
      {
        title: "The Flame Off-the-Wood Grill",
        items: [
          { id: "dtd-4", name: "Sugar-Cured Duck Breast", price: "31", description: "Sweet cured double duck breast grilled over hickory, placed on a sweet potato and country bacon hash with natural sour cherry reduction.", tags: ["Signature"] },
          { id: "dtd-5", name: "Cedar Plank Salmon", price: "29", description: "Scottish salmon roasted on split cedar planks over stone-bed fire, finished with apricot sweet soy glaze and fresh wood-grilled asparagus.", tags: ["GF", "Signature"] },
          { id: "dtd-6", name: "Bacon-Wrapped Pork Tenderloin", price: "34", description: "Flame-kissed medallions wrapped in applewood smoked bacon, paired with sweet peach chutney sauce and savory wild-harvest dirty rice." }
        ]
      },
      {
        title: "Premium Hand-Cut Steaks",
        items: [
          { id: "dtd-7", name: "Bone-In Ribeye (16oz)", price: "48", description: "Perfectly marbled cut cooked on mesquite hearth coal, served with a roasted garlic head and fresh house chimichurri sauce.", tags: ["GF", "Signature"] },
          { id: "dtd-8", name: "Center-Cut Filet Mignon (8oz)", price: "44", description: "Lean, extremely tender beef medallion seared under wood-fired broilers, topped with melted roasted bone marrow herb butter.", tags: ["GF"] },
          { id: "dtd-9", name: "Braised Pork Shoulder", price: "32", description: "Slow-roasted for 12 hours in a cast-iron kettle, served with hand-pulled green chilies, standard warm tortillas, and pickled onions." }
        ]
      },
      {
        title: "Legendary Sides",
        items: [
          { id: "dtd-10", name: "Green Chili Mac & Cheese", price: "10", description: "Spiral cavatappi pasta in rich white cheddar, monterey jack sauce, and diced roasted hatch green chili.", tags: ["Signature", "Spicy"] },
          { id: "dtd-11", name: "Elote Street Corn", price: "8", description: "Wood-grilled corn on cobs charred, brushed in lime crema, cotija dust, and dusted with mild chili powder.", tags: ["GF"] },
          { id: "dtd-12", name: "Sweet Potato Fries", price: "8", description: "Crispy thin-cut sweet potato strips tossed with light maple kosher salt, served with BBQ-aioli dipping sauce." }
        ]
      }
    ],
    "Wine & Cocktails": [
      {
        title: "Craft Cocktails",
        items: [
          { id: "dtwc-1", name: "Famous Huckleberry Frozen Margarita", price: "14", description: "Premium silver tequila, fresh-squeezed limes, triple sec, swirled with real wild-harvested Montana huckleberry puree.", tags: ["Signature"] },
          { id: "dtwc-2", name: "The Governor's Smoked Old Fashioned", price: "16", description: "Bourbon whiskey stirred with blood orange bitters, burnt maple syrup, served in a glass smoked with barrel-wood chips.", tags: ["Signature"] },
          { id: "dtwc-3", name: "Spicy Cucumber Jalapeno Paloma", price: "15", description: "Mezcal craft spirit, raw ruby red grapefruit juice, muddled fresh cucumber slices, fresh jalapeño, and a chili-lime rim.", tags: ["Spicy"] }
        ]
      },
      {
        title: "Wines by the Glass",
        items: [
          { id: "dtwc-4", name: "Oregon Pinot Noir, Erath", price: "14", description: "Silky texture with rich notes of dark red cherries, forest floor, and delicate cooking spices." },
          { id: "dtwc-5", name: "Napa Valley Cabernet Sauvignon, Decoy", price: "16", description: "Bold body, deep tannins featuring black currant, vanilla oak, and long cocoa finish." },
          { id: "dtwc-6", name: "Napa Valley Chardonnay, Sonoma-Cutrer", price: "13", description: "Crisp green apple notes layered with rich buttery cream, vanilla pod, and roasted hazelnut." }
        ]
      }
    ]
  },
  "stonelake-austin": {
    Lunch: [
      {
        title: "Waterfront Starters",
        items: [
          { id: "sl-1", name: "Wood-Fired Guacamole", price: "14", description: "Charred avocado, roasted serrano, cotija, salted tortilla chips.", tags: ["GF", "Signature"] },
          { id: "sl-2", name: "Crispy Calamari", price: "17", description: "Tossed with sliced banana peppers, green onions, served with wood-charred lemon half and sweet-thai chili remoulade." }
        ]
      },
      {
        title: "Bistro Sandwiches",
        items: [
          { id: "sl-3", name: "Lakeside Turkey Club", price: "16", description: "Spit-roasted turkey breast, applewood bacon, visual heirloom tomato, arugula, visual avocado spread, toasted sourdough." },
          { id: "sl-4", name: "Big Ass Burger", price: "18", description: "White cheddar, roasted poblano strip, smoked bacon, home-cut fries.", tags: ["Signature"] }
        ]
      }
    ],
    Dinner: [
      {
        title: "Lakeside Starters",
        items: [
          { id: "sld-1", name: "Spit-Roasted Pork Tamales", price: "15", description: "Steamed sweet corn masa with pulled pork, verde salsa layer, melted pepper jack.", tags: ["Signature", "Spicy"] },
          { id: "sld-2", name: "Iceberg Wedge Salad", price: "13", description: "Crisp iceberg slab, house blue cheese dressing, cherry tomatoes, thick bacon bits, blue cheese crumbles." }
        ]
      },
      {
        title: "Wood-Fired & Rotisserie Specialties",
        items: [
          { id: "sld-3", name: "Rotisserie Spit-Roasted Half Chicken", price: "26", description: "Marinated 24 hours in rosemary garlic brine, slow rotation roasted over mesquite, served with loaded potato mash and natural reduction broth.", tags: ["Signature"] },
          { id: "sld-4", name: "Cedar Plank Salmon", price: "29", description: "Oven-planked salmon, wood-charred asparagus, sweet apricot glaze.", tags: ["GF", "Signature"] },
          { id: "sld-5", name: "Wood-Fired Ribeye (16oz)", price: "48", description: "Aged USDA Choice steak charred over mesquite flames, served with a head of roasted garlic and seasoned herb butter.", tags: ["GF"] }
        ]
      },
      {
        title: "Signature Hot Sides",
        items: [
          { id: "sld-6", name: "Green Chili Mac & Cheese", price: "10", description: "Twisted elbow pasta in white cheddar sauce and fire-roasted green chilies.", tags: ["Signature"] },
          { id: "sld-7", name: "Smote Jalapeno Grits", price: "8", description: "Rich, creamy southern grits with hand-pulled corn, cheddar, and jalapeños." }
        ]
      }
    ],
    "Wine & Cocktails": [
      {
        title: "Waterfront Libations",
        items: [
          { id: "slwc-1", name: "Famous Huckleberry Margarita", price: "14", description: "Swirl of wild-harvested huckleberries, premium gold tequila, orange liqueur, lime juice.", tags: ["Signature"] },
          { id: "slwc-2", name: "Austin Sunset Punch", price: "14", description: "Coconut rum, fresh peach schnapps, mango juice, cold-pressed pineapple, floated with grenadine crown." }
        ]
      }
    ]
  },
  scottsdale: {
    Lunch: [
      {
        title: "Southwestern Starters",
        items: [
          { id: "scl-1", name: "Wood-Fired Guacamole", price: "14", description: "Serrano chilies, roasted avocado, fresh white cheese cotija, warm salted tortilla chips.", tags: ["GF", "Signature"] },
          { id: "scl-2", name: "Sonoran Queso Fundido", price: "15", description: "Melted monterey jack cheese, pork chorizo crumbles, roasted hatch green chilies, served with warm house-made flour tortillas.", tags: ["Spicy"] }
        ]
      }
    ],
    Dinner: [
      {
        title: "Western Starters",
        items: [
          { id: "scd-1", name: "Wood-Fired Guacamole", price: "14", description: "Charred avocado, roasted jalapeño, lime juice, cotija splash.", tags: ["GF"] },
          { id: "scd-2", name: "Pork Tamales", price: "15", description: "Green chili masa tamales inside fresh corn husk, served with fire-roasted tomatillo salsa, jack cheese layer.", tags: ["Signature", "Spicy"] }
        ]
      },
      {
        title: "Ranch Specialties Hand-Cooked",
        items: [
          { id: "scd-3", name: "Double Pork Chop (14oz)", price: "36", description: "Thick hand-cut premium bone-in pork chop, grilled over oak logs, accented with an apple-maple reduction and loaded mashed potatoes.", tags: ["Signature"] },
          { id: "scd-4", name: "Bacon-Wrapped Pork Tenderloin", price: "34", description: "Medallions wrapped in applewood bacon, paired with sweet peach syrup and wild rice.", tags: ["GF"] },
          { id: "scd-5", name: "Cedar Plank Salmon", price: "29", description: "Roasted on cedar planks with apricot sweet glaze and grilled asparagus.", tags: ["GF", "Signature"] },
          { id: "scd-6", name: "Dry-Aged Ribeye (16oz)", price: "52", description: "USDA Prime status, dry-aged 28 days for exceptional taste depth, wood-fired, roasted garlic clove.", tags: ["GF", "Signature"] }
        ]
      },
      {
        title: "Campfire Sides",
        items: [
          { id: "scd-7", name: "Green Chili Mac & Cheese", price: "10", description: "Rich, bubbly cheddar and hatch green chili mac.", tags: ["Signature", "Spicy"] },
          { id: "scd-8", name: "Sweet Potato Mash", price: "8", description: "Whipped yams with maple brown sugar and a touch of bourbon butter." }
        ]
      }
    ],
    "Wine & Cocktails": [
      {
        title: "Desert Elixirs",
        items: [
          { id: "scwc-1", name: "Famous Huckleberry Margarita", price: "14", description: "Tequila Blanco, wild-grown Montana huckleberry extract, fresh lime.", tags: ["Signature"] },
          { id: "scwc-2", name: "Scottsdale Saguaro Mule", price: "15", description: "Desert prickly pear syrup, fresh lime, organic ginger beer, high-rye bourbon whiskey, mint garnish." }
        ]
      }
    ]
  }
};

export const REWARDS_DEETS = {
  title: "RF Loyalty Club",
  perks: [
    "Earn 1 Point for every $1 spent",
    "$10 Reward certificate for every 150 points",
    "Complimentary wood-fired appetizer on your birthday",
    "Priority access to booking holiday tables",
    "Special invitations to exclusive winemaker dining events"
  ]
};

export const STORY_SECTIONS = {
  philosophy: {
    title: "Philosophy of the Flame",
    paragraph1: "At Roaring Fork, we believe that the flame is not just a cooking tool—it is the very soul of culinary craftsmanship. The heat of open wood fires coaxes out deep, complex flavor undertones that modern electric ovens can never replicate.",
    paragraph2: "We utilize seasoned oak, hickory, and mesquite woods to grill, roast, and bake our dishes. This technique locks in moisture, creates a caramelized bark, and elevates pure ingredients into unforgettable Western meals."
  },
  history: {
    title: "The Heritage of Rugged & Refined",
    timeline: [
      { year: "1999", title: "The Hearth is Sparked", description: "The original Roaring Fork was established in Old Town Scottsdale with a mission to serve honest, flavorful American Western cooking over open flames." },
      { year: "2003", title: "Austin Congress Spark", description: "Roaring Fork arrived in downtown Austin, establishing a historic flagship on Congress Avenue with cozy rockwork and deep leather booths." },
      { year: "2008", title: "Waterfront Sanctuary", description: "Stonelake Austin made its debut overlooking North Austin's natural lakebed, providing a scenic terrace, lakeside glass views, and sunset dining." },
      { year: "Present Day", title: "Honoring the Fire", description: "Across both legacy markets, our teams maintain the intense daily wood-fuel chopping and slow spit-roasting techniques that defined us from day one." }
    ]
  }
};

export const FAQS = [
  { q: "Is there a dress code in your restaurants?", a: "We embrace a 'Rugged Meets Refined' dress code. Guests are welcome in upscale-casual attire, premium denim, boots, and collared shirts. Athletic wear, swimwear, and undershirts are discouraged." },
  { q: "Do you accommodate gluten-free and allergy dietary requests?", a: "Yes, absolutely! Many of our wood-fired proteins and sides are naturally gluten-free (look for the GF badge on our menu lists). Please advise your server of any severe food allergies so our kitchen can adjust prep lines." },
  { q: "How do I book a private dynamic dining event?", a: "You can submit an event inquiry on our Private Dining page, or call your desired location directly to discuss room layout adjustments, curated set menus, and visual audiovisual equipment availability." },
  { q: "Are pets allowed on your outdoor patio spaces?", a: "Our scenic outdoor patio at Stonelake Austin is dog-friendly! Service animals are welcome at all locations in accordance with ADA guidelines." }
];
