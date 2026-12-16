/* ==========================================================================
   EASSY GO TRAVELS - Static Site Data Catalog
   Edit this file to update services, destinations, packages, gallery items,
   genuine customer testimonials, or the official Google Review URL.
   ========================================================================== */

window.EASSY_GO_DATA = {
  business: {
    name: "EASSY GO TRAVELS",
    tagline: "To make your travel easy...!",
    managingDirector: "K. Sudhakar",
    phones: ["8885283509", "8121617372"],
    whatsappNumber: "918885283509",
    email: "eassygotravels@gmail.com",
    website: "www.eassygo.com",
    address:
      "5-1-252, Mahalakshmi Complex, 1st Floor, Above Adhaab Restaurant, NAD Junction, Visakhapatnam – 530027, Andhra Pradesh, India.",
    googleMapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=Mahalakshmi+Complex+NAD+Junction+Visakhapatnam+530027",
    // Paste your official Google Business Profile review link below once available:
    googleReviewUrl: "",
    // Add official social profile URLs here only when active:
    socialLinks: []
  },

  services: [
    {
      id: "passport-assistance",
      title: "Passport Assistance",
      category: "Documentation & Forex",
      image: "assets/images/service-passport-visa.jpg",
      icon: "passport",
      shortDescription:
        "Guidance for fresh passport applications, renewals, document verification, and appointment scheduling."
    },
    {
      id: "tourist-visa-assistance",
      title: "Tourist Visa Assistance",
      category: "Documentation & Forex",
      image: "assets/images/service-passport-visa.jpg",
      icon: "visa",
      shortDescription:
        "Dedicated support for tourist visa documentation, embassy application forms, and itinerary letters."
    },
    {
      id: "forex-services",
      title: "Forex Services",
      category: "Documentation & Forex",
      image: "assets/images/service-forex.jpg",
      icon: "forex",
      shortDescription:
        "Convenient foreign currency exchange assistance and travel money guidance for international departures."
    },
    {
      id: "holiday-packages",
      title: "Holiday Packages",
      category: "Holidays & Tours",
      image: "assets/images/hero-luxury-resort.jpg",
      icon: "luggage",
      shortDescription:
        "Tailored domestic and international vacation packages covering accommodations, transfers, and sightseeing."
    },
    {
      id: "cruise-booking",
      title: "Cruise Booking",
      category: "Holidays & Tours",
      image: "assets/images/service-cruise.jpg",
      icon: "cruise",
      shortDescription:
        "Ocean and luxury cruise reservations with cabin selection, dining plans, and port excursion planning."
    },
    {
      id: "hotel-bookings",
      title: "Hotel Bookings",
      category: "Flights & Hotels",
      image: "assets/images/service-hotel.jpg",
      icon: "hotel",
      shortDescription:
        "Verified resorts, family hotels, and business stays across major domestic and international cities."
    },
    {
      id: "domestic-flight-booking",
      title: "Domestic Flight Booking",
      category: "Flights & Hotels",
      image: "assets/images/service-flight.jpg",
      icon: "plane",
      shortDescription:
        "Reliable domestic air ticket reservations across India with convenient schedules and fare options."
    },
    {
      id: "international-flight-booking",
      title: "International Flight Booking",
      category: "Flights & Hotels",
      image: "assets/images/hero-flight-mountains.jpg",
      icon: "globe",
      shortDescription:
        "Global airline reservations with optimized connections, baggage guidance, and group seating support."
    },
    {
      id: "domestic-tour-packages",
      title: "Domestic Tour Packages",
      category: "Holidays & Tours",
      image: "assets/images/dest-kashmir.jpg",
      icon: "map",
      shortDescription:
        "Explore Kashmir, Manali, Goa, Kerala, Rajasthan, and Andaman with customized Indian holiday itineraries."
    },
    {
      id: "international-tour-packages",
      title: "International Tour Packages",
      category: "Holidays & Tours",
      image: "assets/images/dest-dubai.jpg",
      icon: "compass",
      shortDescription:
        "Curated overseas holidays to Dubai, Thailand, Singapore, Malaysia, Maldives, Bali, Switzerland, and Europe."
    },
    {
      id: "adventure-tours",
      title: "Adventure Tours",
      category: "Holidays & Tours",
      image: "assets/images/service-adventure.jpg",
      icon: "mountain",
      shortDescription:
        "Scenic mountain treks, alpine adventures, water sports experiences, and outdoor group getaways."
    },
    {
      id: "student-packages",
      title: "Student Packages",
      category: "Holidays & Tours",
      image: "assets/images/service-student.jpg",
      icon: "student",
      shortDescription:
        "Travel planning for students going abroad, including airfare guidance, baggage options, and group tours."
    },
    {
      id: "honeymoon-packages",
      title: "Honeymoon Packages",
      category: "Holidays & Tours",
      image: "assets/images/service-honeymoon.jpg",
      icon: "heart",
      shortDescription:
        "Romantic island villas, hill-station retreats, and thoughtfully planned getaways for newlyweds."
    }
  ],

  destinations: [
    // INDIA
    {
      slug: "kashmir",
      name: "Kashmir",
      region: "India",
      image: "assets/images/dest-kashmir.jpg",
      shortDescription:
        "Dal Lake Shikara rides, snow-draped Gulmarg meadows, and serene Pahalgam valleys."
    },
    {
      slug: "manali",
      name: "Manali",
      region: "India",
      image: "assets/images/dest-manali.jpg",
      shortDescription:
        "Himalayan mountain vistas, Solang Valley alpine trails, and pine-forested river retreats."
    },
    {
      slug: "goa",
      name: "Goa",
      region: "India",
      image: "assets/images/dest-goa.jpg",
      shortDescription:
        "Palm-fringed beaches, coastal resorts, heritage quarters, and relaxed Arabian Sea sunsets."
    },
    {
      slug: "kerala",
      name: "Kerala",
      region: "India",
      image: "assets/images/dest-kerala.jpg",
      shortDescription:
        "Alleppey houseboat cruises, misty Munnar tea gardens, and tranquil emerald backwaters."
    },
    {
      slug: "rajasthan",
      name: "Rajasthan",
      region: "India",
      image: "assets/images/dest-rajasthan.jpg",
      shortDescription:
        "Royal palaces of Jaipur and Udaipur, historic forts, and rich cultural heritage."
    },
    {
      slug: "andaman",
      name: "Andaman",
      region: "India",
      image: "assets/images/dest-andaman.jpg",
      shortDescription:
        "Turquoise lagoons, Radhanagar white-sand shores, and coral island getaways."
    },
    // INTERNATIONAL
    {
      slug: "dubai",
      name: "Dubai",
      region: "International",
      image: "assets/images/dest-dubai.jpg",
      shortDescription:
        "Burj Khalifa skyline, Marina cruises, luxury shopping boulevards, and desert safaris."
    },
    {
      slug: "thailand",
      name: "Thailand",
      region: "International",
      image: "assets/images/dest-thailand.jpg",
      shortDescription:
        "Phi Phi limestone islands, ornate Bangkok temples, and vibrant coastal beach resorts."
    },
    {
      slug: "singapore",
      name: "Singapore",
      region: "International",
      image: "assets/images/dest-singapore.jpg",
      shortDescription:
        "Marina Bay waterfront, Gardens by the Bay, Sentosa Island, and family attractions."
    },
    {
      slug: "malaysia",
      name: "Malaysia",
      region: "International",
      image: "assets/images/dest-malaysia.jpg",
      shortDescription:
        "Petronas Twin Towers in Kuala Lumpur, Genting Highlands, and Langkawi island beaches."
    },
    {
      slug: "maldives",
      name: "Maldives",
      region: "International",
      image: "assets/images/dest-maldives.jpg",
      shortDescription:
        "Private overwater villas, Indian Ocean coral reefs, and turquoise island sanctuaries."
    },
    {
      slug: "bali",
      name: "Bali",
      region: "International",
      image: "assets/images/dest-bali.jpg",
      shortDescription:
        "Ubud emerald rice terraces, scenic coastal temples, and relaxing tropical resorts."
    },
    {
      slug: "switzerland",
      name: "Switzerland",
      region: "International",
      image: "assets/images/dest-switzerland.jpg",
      shortDescription:
        "Panoramic Swiss Alps rail journeys, snow-capped peaks, and pristine lakeside towns."
    },
    {
      slug: "europe",
      name: "Europe",
      region: "International",
      image: "assets/images/dest-europe.jpg",
      shortDescription:
        "Classic multi-country tours across Paris, Rome, Venice, and scenic Alpine capitals."
    }
  ],

  packages: [
    {
      id: "dubai-skyline-escape",
      title: "Dubai Skyline & Desert Escape",
      destinationSlug: "dubai",
      destinationName: "Dubai",
      region: "International",
      category: "International Tour",
      duration: "5 Days / 4 Nights",
      priceLabel: "Contact for Price",
      featured: true,
      image: "assets/images/dest-dubai.jpg",
      shortItinerary:
        "Enjoy a guided Dubai city tour, Burj Khalifa visit, Marina dhow dinner cruise, and an evening desert safari.",
      highlights: [
        "Hotel stay with daily breakfast",
        "Burj Khalifa & Dubai Mall visit",
        "Desert Safari with cultural dinner",
        "Airport transfers & tourist visa assistance"
      ]
    },
    {
      id: "maldives-honeymoon-retreat",
      title: "Maldives Turquoise Honeymoon Retreat",
      destinationSlug: "maldives",
      destinationName: "Maldives",
      region: "International",
      category: "Honeymoon",
      duration: "4 Days / 3 Nights",
      priceLabel: "Contact for Price",
      featured: true,
      image: "assets/images/dest-maldives.jpg",
      shortItinerary:
        "Speedboat or seaplane transfer to an island resort with beachfront or overwater villa stays and lagoon relaxation.",
      highlights: [
        "Beachfront or overwater villa options",
        "Return resort transfers included",
        "Breakfast & curated dining options",
        "Personalized honeymoon trip support"
      ]
    },
    {
      id: "kashmir-dal-lake-holiday",
      title: "Kashmir Dal Lake & Gulmarg Holiday",
      destinationSlug: "kashmir",
      destinationName: "Kashmir",
      region: "India",
      category: "Domestic Tour",
      duration: "6 Days / 5 Nights",
      priceLabel: "Contact for Price",
      featured: true,
      image: "assets/images/dest-kashmir.jpg",
      shortItinerary:
        "Experience Srinagar houseboats and Dal Lake Shikara rides alongside scenic excursions to Gulmarg and Pahalgam.",
      highlights: [
        "Houseboat & hotel accommodation",
        "Shikara ride on Dal Lake",
        "Gulmarg & Pahalgam day sightseeing",
        "Private vehicle transfers"
      ]
    },
    {
      id: "switzerland-alps-rail",
      title: "Switzerland Scenic Alps & Rail Tour",
      destinationSlug: "switzerland",
      destinationName: "Switzerland",
      region: "International",
      category: "International Tour",
      duration: "7 Days / 6 Nights",
      priceLabel: "Contact for Price",
      featured: true,
      image: "assets/images/dest-switzerland.jpg",
      shortItinerary:
        "Explore Zurich, Lucerne, and Interlaken via panoramic Swiss rail routes with alpine mountain excursions.",
      highlights: [
        "Scenic Swiss rail pass connectivity",
        "Alpine mountain peak excursion",
        "Lucerne & Interlaken hotel stays",
        "Schengen tourist visa guidance"
      ]
    },
    {
      id: "kerala-hills-backwaters",
      title: "Kerala Hills & Backwaters Escape",
      destinationSlug: "kerala",
      destinationName: "Kerala",
      region: "India",
      category: "Domestic Tour",
      duration: "5 Days / 4 Nights",
      priceLabel: "Contact for Price",
      featured: true,
      image: "assets/images/dest-kerala.jpg",
      shortItinerary:
        "Journey from Cochin to Munnar tea estates, Thekkady spice gardens, and an overnight houseboat cruise in Alleppey.",
      highlights: [
        "Munnar hill resort stay",
        "Private Alleppey houseboat cruise",
        "Houseboat meals included",
        "Dedicated chauffeur-driven transfers"
      ]
    },
    {
      id: "singapore-malaysia-twin",
      title: "Singapore & Malaysia Twin-City Delight",
      destinationSlug: "singapore",
      destinationName: "Singapore & Malaysia",
      region: "International",
      category: "International Tour",
      duration: "6 Days / 5 Nights",
      priceLabel: "Contact for Price",
      featured: true,
      image: "assets/images/dest-singapore.jpg",
      shortItinerary:
        "Discover Marina Bay and Sentosa Island in Singapore before continuing to Kuala Lumpur and Genting Highlands.",
      highlights: [
        "Singapore & Kuala Lumpur city tours",
        "Sentosa Island attractions",
        "Genting Highlands excursion",
        "Visa & inter-city transfer support"
      ]
    },
    {
      id: "bali-ubud-coastal",
      title: "Bali Ubud & Coastal Sanctuary",
      destinationSlug: "bali",
      destinationName: "Bali",
      region: "International",
      category: "Honeymoon",
      duration: "6 Days / 5 Nights",
      priceLabel: "Contact for Price",
      featured: false,
      image: "assets/images/dest-bali.jpg",
      shortItinerary:
        "Combine Ubud's terraced rice landscapes and cultural temples with relaxing coastal beach resort stays.",
      highlights: [
        "Ubud & coastal resort split stay",
        "Ubud & Kintamani sightseeing",
        "Tanah Lot sunset temple visit",
        "Private airport & tour transfers"
      ]
    },
    {
      id: "thailand-island-hop",
      title: "Thailand Bangkok & Phuket Island Hop",
      destinationSlug: "thailand",
      destinationName: "Thailand",
      region: "International",
      category: "International Tour",
      duration: "6 Days / 5 Nights",
      priceLabel: "Contact for Price",
      featured: false,
      image: "assets/images/dest-thailand.jpg",
      shortItinerary:
        "Blend Bangkok city temples with Phuket beaches and a full-day Phi Phi Island speedboat excursion.",
      highlights: [
        "Phi Phi Island speedboat tour",
        "Bangkok city & temple tour",
        "Beach resort stay in Phuket",
        "Airport & ferry transfers"
      ]
    },
    {
      id: "andaman-coral-escape",
      title: "Andaman Havelock & Coral Escape",
      destinationSlug: "andaman",
      destinationName: "Andaman",
      region: "India",
      category: "Domestic Tour",
      duration: "5 Days / 4 Nights",
      priceLabel: "Contact for Price",
      featured: false,
      image: "assets/images/dest-andaman.jpg",
      shortItinerary:
        "Explore Port Blair, sail via cruise ferry to Havelock's Radhanagar Beach, and visit Neil Island.",
      highlights: [
        "Port Blair, Havelock & Neil stays",
        "Private ferry tickets included",
        "Radhanagar Beach sunset tour",
        "Local sightseeing transfers"
      ]
    },
    {
      id: "manali-adventure-trail",
      title: "Manali Himalayan Adventure Trail",
      destinationSlug: "manali",
      destinationName: "Manali",
      region: "India",
      category: "Adventure",
      duration: "5 Days / 4 Nights",
      priceLabel: "Contact for Price",
      featured: false,
      image: "assets/images/dest-manali.jpg",
      shortItinerary:
        "Discover Solang Valley alpine trails, Atal Tunnel viewpoints, and scenic Himalayan valley adventures.",
      highlights: [
        "Mountain resort accommodation",
        "Solang Valley & Atal Tunnel tour",
        "Guided outdoor activity options",
        "Comfortable transfer arrangements"
      ]
    },
    {
      id: "rajasthan-heritage-circuit",
      title: "Rajasthan Royal Heritage Circuit",
      destinationSlug: "rajasthan",
      destinationName: "Rajasthan",
      region: "India",
      category: "Domestic Tour",
      duration: "6 Days / 5 Nights",
      priceLabel: "Contact for Price",
      featured: false,
      image: "assets/images/dest-rajasthan.jpg",
      shortItinerary:
        "Travel across Jaipur's Pink City palaces, Jodhpur's forts, and Udaipur's serene lakeside heritage.",
      highlights: [
        "Jaipur, Jodhpur & Udaipur stays",
        "Hawa Mahal & Amber Fort visits",
        "Lake Pichola evening boat ride",
        "Private AC vehicle throughout"
      ]
    },
    {
      id: "goa-coastal-getaway",
      title: "Goa Coastal Resort Getaway",
      destinationSlug: "goa",
      destinationName: "Goa",
      region: "India",
      category: "Domestic Tour",
      duration: "4 Days / 3 Nights",
      priceLabel: "Contact for Price",
      featured: false,
      image: "assets/images/dest-goa.jpg",
      shortItinerary:
        "Unwind at a handpicked North or South Goa resort with heritage sightseeing and sunset coastal views.",
      highlights: [
        "Curated resort stay with breakfast",
        "North & South Goa sightseeing",
        "Airport or station transfers",
        "Flexible beach leisure time"
      ]
    },
    {
      id: "europe-grand-highlights",
      title: "Europe Grand Highlights Tour",
      destinationSlug: "europe",
      destinationName: "Europe",
      region: "International",
      category: "International Tour",
      duration: "10 Days / 9 Nights",
      priceLabel: "Contact for Price",
      featured: false,
      image: "assets/images/dest-europe.jpg",
      shortItinerary:
        "Experience Paris landmarks, Swiss alpine scenery, and iconic Italian cities in one seamless European journey.",
      highlights: [
        "Multi-country European itinerary",
        "Quality hotel stays with breakfast",
        "Guided sightseeing & transfers",
        "Schengen visa & flight assistance"
      ]
    },
    {
      id: "luxury-ocean-cruise",
      title: "Luxury Ocean Cruise Voyage",
      destinationSlug: "singapore",
      destinationName: "International Cruises",
      region: "International",
      category: "Cruise",
      duration: "4 Days / 3 Nights",
      priceLabel: "Contact for Price",
      featured: false,
      image: "assets/images/service-cruise.jpg",
      shortItinerary:
        "Sail aboard a premier cruise liner featuring ocean-view cabins, onboard dining, and port excursions.",
      highlights: [
        "Interior, ocean-view & balcony cabins",
        "Main dining & onboard entertainment",
        "Pre/post-cruise flight & hotel support",
        "Port documentation guidance"
      ]
    }
  ],

  gallery: [
    {
      title: "Luxury Overwater Island Sanctuary",
      category: "Hotels & Resorts",
      location: "Maldives",
      image: "assets/images/hero-luxury-resort.jpg",
      alt: "Aerial golden-hour view of a luxury tropical island resort with overwater villas"
    },
    {
      title: "Alpine Flight Horizon",
      category: "International",
      location: "European Alps Route",
      image: "assets/images/hero-flight-mountains.jpg",
      alt: "View over commercial aircraft wing above snow-capped alpine peaks"
    },
    {
      title: "Dal Lake Morning Shikara",
      category: "Domestic",
      location: "Kashmir, India",
      image: "assets/images/dest-kashmir.jpg",
      alt: "Wooden Shikara boats on calm Dal Lake in Kashmir at sunrise"
    },
    {
      title: "Dubai Twilight Skyline",
      category: "International",
      location: "Dubai, UAE",
      image: "assets/images/dest-dubai.jpg",
      alt: "Burj Khalifa and Downtown Dubai skyline at twilight"
    },
    {
      title: "Radhanagar Turquoise Shores",
      category: "Beaches",
      location: "Andaman, India",
      image: "assets/images/dest-andaman.jpg",
      alt: "Turquoise lagoon and white sand at Radhanagar Beach in Andaman"
    },
    {
      title: "Mediterranean Luxury Cruise",
      category: "Cruises",
      location: "International Waters",
      image: "assets/images/service-cruise.jpg",
      alt: "Modern luxury white cruise ship sailing at golden hour"
    },
    {
      title: "Swiss Alps Scenic Viaduct",
      category: "International",
      location: "Switzerland",
      image: "assets/images/dest-switzerland.jpg",
      alt: "Red Swiss mountain train crossing stone viaduct in the Alps"
    },
    {
      title: "Alleppey Emerald Backwaters",
      category: "Domestic",
      location: "Kerala, India",
      image: "assets/images/dest-kerala.jpg",
      alt: "Traditional Kerala houseboat gliding along palm-lined backwaters"
    },
    {
      title: "Himalayan Valley Trekking",
      category: "Adventure",
      location: "Himalayas, India",
      image: "assets/images/service-adventure.jpg",
      alt: "Scenic Himalayan mountain valley and outdoor trekking landscape"
    },
    {
      title: "Phi Phi Emerald Cove",
      category: "Beaches",
      location: "Thailand",
      image: "assets/images/dest-thailand.jpg",
      alt: "Longtail boat on emerald waters near Phi Phi limestone cliffs"
    },
    {
      title: "SkyPark Infinity Pool",
      category: "Hotels & Resorts",
      location: "Singapore",
      image: "assets/images/service-hotel.jpg",
      alt: "Luxury hotel rooftop infinity pool overlooking city skyline"
    },
    {
      title: "South Goa Golden Sunset",
      category: "Beaches",
      location: "Goa, India",
      image: "assets/images/dest-goa.jpg",
      alt: "Palm-fringed beach in Goa at golden hour sunset"
    }
  ],

  /* Add verified genuine customer reviews below as you receive them.
     Example:
     {
       customerName: "Verified Traveller Name",
       rating: 5,
       serviceUsed: "Dubai Holiday Package",
       date: "December 2026",
       reviewText: "Actual quote from customer..."
     }
  */
  testimonials: []
};
