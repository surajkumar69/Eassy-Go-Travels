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
    {
      slug: "sikkim-darjeeling",
      name: "Sikkim & Darjeeling",
      region: "India",
      image: "assets/images/dest-sikkim.jpg",
      shortDescription:
        "Gangtok, Tsomgo Lake, Pelling monasteries, Kanchenjunga viewpoints, and Darjeeling tea hills."
    },
    {
      slug: "char-dham",
      name: "Char Dham (Uttarakhand)",
      region: "India",
      image: "assets/images/dest-chardham.jpg",
      shortDescription:
        "Sacred Himalayan shrines of Yamunotri, Gangotri, Kedarnath, and Badrinath."
    },
    {
      slug: "varanasi-ayodhya",
      name: "Varanasi, Bodhgaya & Ayodhya",
      region: "India",
      image: "assets/images/dest-varanasi.jpg",
      shortDescription:
        "Sacred Ganga Ghats of Varanasi, Bodhgaya temples, Prayagraj Sangam, Ayodhya, and Lucknow."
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
      id: "sikkim-darjeeling-6n-7d",
      title: "Sikkim & Darjeeling Himalayan Tour (6N / 7D)",
      destinationSlug: "sikkim-darjeeling",
      destinationName: "Gangtok, Pelling & Darjeeling",
      region: "India",
      category: "Domestic Tour",
      duration: "7 Days / 6 Nights (6N/7D)",
      priceLabel: "Contact for Price",
      featured: true,
      image: "assets/images/dest-sikkim.jpg",
      shortItinerary:
        "Complete 6N/7D circuit from Bagdogra / NJP covering Gangtok, Tsomgo Lake & Baba Mandir, Pelling monasteries, and Darjeeling Tiger Hill sunrise.",
      highlights: [
        "Day 1–2: Gangtok, M.G. Marg, Tsomgo Lake (12,400 ft.) & Baba Mandir (13,200 ft.)",
        "Day 3–4: Pelling, Rimbi Falls, Khecheopalri Lake, Pemayangtse & Rabdantse",
        "Day 5–6: Darjeeling Mall, Tiger Hill sunrise, Ghoom Monastery & Batasia Loop",
        "Day 7: Transfer to Bagdogra Airport (IXB) / NJP Railway Station"
      ],
      fullItinerary: [
        {
          day: "Day 1",
          title: "Arrival at Bagdogra Airport / NJP – Gangtok",
          description:
            "On arrival at Bagdogra Airport / New Jalpaiguri Railway Station (NJP), you will be received by our representative and assisted with your transfer to Gangtok (approx. 6 hrs scenic Himalayan drive). Check in to the hotel, relax, and enjoy an evening walk on M.G. Road. Overnight stay at Gangtok."
        },
        {
          day: "Day 2",
          title: "Tsomgo Lake + Baba Mandir (Exclude: Nathu La Pass)",
          description:
            "After breakfast, early morning excursion to Tsomgo Lake (12,400 ft., avg. depth 50 ft., revered by locals and frozen during winter) and Baba Mandir (13,200 ft.). Return to Gangtok with evening free for personal activities and shopping at M.G. Marg. Overnight stay at Gangtok."
        },
        {
          day: "Day 3",
          title: "Gangtok – Pelling",
          description:
            "After breakfast, proceed to Pelling (115 km from Gangtok), a scenic West Sikkim hill town nestled at 2,150 m (7,200 ft.) surrounded by Himalayan vistas. Reach Pelling by late afternoon. Overnight stay at Pelling."
        },
        {
          day: "Day 4",
          title: "Pelling Local Sightseeing (Exclude: Skywalk)",
          description:
            "After breakfast at hotel, visit Rimbi Water Falls, Rimbi Rock Garden, Khecheopalri Lake (sacred Buddhist wish-fulfilling lake kept clear of leaves), Khecheopalri Monastery, Pemayangtse Monastery, and Rabdantse Ruins with panoramic views of the Kanchenjunga ranges. Overnight stay at Pelling."
        },
        {
          day: "Day 5",
          title: "Pelling – Darjeeling",
          description:
            "After breakfast, drive (max. 4 hours) to Darjeeling — 'The Queen of the Hills' and 'The Land of the Mystic Thunderbolt'. Check in to your hotel and spend the rest of the day at leisure on the renowned Mall. Overnight stay at Darjeeling."
        },
        {
          day: "Day 6",
          title: "Darjeeling Local Sightseeing",
          description:
            "Early morning (04:00 AM) drive to Tiger Hill (8,400 ft.) to witness sunrise over Mt. Khangchendzongha (28,208 ft., world's 3rd highest peak), visiting Ghoom Monastery and Batasia Loop on the return. After breakfast visit Himalayan Mountaineering Institute, P.N. Zoological Park (closed Thursday), Tenzing Rock, Tibetan Refugee Self-Help Center (closed Sunday), Tea Garden (outer view), and Japanese Temple. Evening free for shopping/leisure. Overnight stay at Darjeeling."
        },
        {
          day: "Day 7",
          title: "Darjeeling – NJP / Bagdogra Airport",
          description:
            "After breakfast, transfer to Bagdogra Airport (IXB) / New Jalpaiguri Railway Station (NJP) / Siliguri (75 km, approx. 3½–4 hours). Guests are advised to start early for a relaxed onward journey with sweet memories."
        }
      ],
      itineraryNotes: [
        "Nathu La Pass (Day 2): Excluded from base package — always at extra cost and conditional. Must be arranged the previous night with Voter ID card; once booked, the amount is non-refundable even if the trip gets cancelled.",
        "Pelling Skywalk (Day 4): Excluded from standard local sightseeing.",
        "Tiger Hill (Day 6): Visit is conditional and depends upon permit availability. P.N. Zoological Park is closed on Thursday; Tibetan Refugee Self-Help Center is closed on Sunday."
      ]
    },
    {
      id: "char-dham-yatra-2027",
      title: "Char Dham Yatra 2027",
      destinationSlug: "char-dham",
      destinationName: "Yamunotri, Gangotri, Kedarnath & Badrinath",
      region: "India",
      category: "Pilgrimage",
      duration: "2027 Season · Custom Durations",
      priceLabel: "Contact for Price",
      featured: true,
      image: "assets/images/dest-chardham.jpg",
      shortItinerary:
        "Sacred Uttarakhand pilgrimage circuit covering Yamunotri, Gangotri, Kedarnath, and Badrinath with stay arrangements, transport, and yatra guidance for 2027.",
      highlights: [
        "All 4 Sacred Shrines: Yamunotri, Gangotri, Kedarnath & Badrinath",
        "Road & helicopter yatra planning options",
        "Haridwar / Rishikesh / Dehradun pickup & drop support",
        "2027 early enquiry, hotel stays & yatra registration guidance"
      ],
      fullItinerary: [
        {
          day: "Dham 1",
          title: "Yamunotri Dham (Source of River Yamuna)",
          description:
            "Journey via Barkot to Janki Chatti and proceed to the sacred Yamunotri Temple nestled in the Garhwal Himalayas, with accommodation and meal support arranged along the route."
        },
        {
          day: "Dham 2",
          title: "Gangotri Dham (Origin of Sacred River Ganga)",
          description:
            "Travel via Uttarkashi along the scenic Bhagirathi valley to offer prayers at Gangotri Temple and visit nearby heritage sites."
        },
        {
          day: "Dham 3",
          title: "Kedarnath Dham (Jyotirlinga Shrine)",
          description:
            "Proceed via Guptkashi / Sitapur / Sonprayag toward Shri Kedarnath Temple, with guidance on trek logistics, pony/palki options, or helicopter booking assistance."
        },
        {
          day: "Dham 4",
          title: "Badrinath Dham & Mana Village",
          description:
            "Visit Shri Badrinath Temple along the Alaknanda River, Tapt Kund, and nearby Mana Village before returning via Rudraprayag / Rishikesh / Haridwar."
        }
      ],
      itineraryNotes: [
        "Char Dham Yatra 2027 opening dates, registration windows, and helicopter slots follow official Uttarakhand government and temple committee announcements.",
        "Contact EASSY GO TRAVELS on WhatsApp for custom family, senior-citizen, or group itineraries departing from Visakhapatnam or Delhi / Haridwar."
      ]
    },
    {
      id: "kashi-bodhgaya-prayagraj-ayodhya-lucknow",
      title: "Kashi, Bodhgaya, Prayagraj, Ayodhya & Lucknow Circuit (7N / 8D)",
      destinationSlug: "varanasi-ayodhya",
      destinationName: "Varanasi, Bodhgaya, Prayagraj, Ayodhya & Lucknow",
      region: "India",
      category: "Pilgrimage",
      duration: "8 Days / 7 Nights (7N/8D)",
      priceLabel: "Contact for Price",
      featured: true,
      image: "assets/images/dest-varanasi.jpg",
      shortItinerary:
        "Guided spiritual tour with 3-Star accommodations and Dinner + Breakfast covering Varanasi (3N), Bodhgaya (1N), Prayagraj (1N), Ayodhya (1N), and Lucknow (1N).",
      highlights: [
        "Nights 1, 2 & 4: Varanasi – Hotel Banaras Palace (3★ Standard, Dinner + Breakfast)",
        "Night 3: Bodhgaya – Hotel Stay (Dinner + Breakfast)",
        "Night 5: Prayagraj – Hotel Sukhdham (3★, Dinner + Breakfast)",
        "Nights 6 & 7: Ayodhya (Hotel Trimrooms Shubharambh 3★ Standard, Dinner + Breakfast) & Lucknow"
      ],
      fullItinerary: [
        {
          day: "1st & 2nd Nights",
          title: "Varanasi – Hotel Banaras Palace (3 Star Standard)",
          description:
            "Two-night stay in Varanasi at Hotel Banaras Palace (3 Star Standard) with Dinner + Breakfast included. Ideal base for Kashi Vishwanath darshan, Ganga Ghats, Sarnath, and evening Ganga Aarti."
        },
        {
          day: "3rd Night",
          title: "Bodhgaya Overnight Stay",
          description:
            "Proceed to Bodhgaya for your 3rd night stay with Dinner + Breakfast included, covering Mahabodhi Temple and sacred Buddhist sites."
        },
        {
          day: "4th Night",
          title: "Return to Varanasi – Hotel Banaras Palace (3 Star Standard)",
          description:
            "Return to Varanasi for your 4th night stay at Hotel Banaras Palace (3 Star Standard) with Dinner + Breakfast included."
        },
        {
          day: "5th Night",
          title: "Prayagraj – Hotel Sukhdham (3 Star)",
          description:
            "Travel to Prayagraj for Triveni Sangam and temple visits with overnight stay at Hotel Sukhdham (3 Star) including Dinner + Breakfast."
        },
        {
          day: "6th Night",
          title: "Ayodhya – Hotel Trimrooms Shubharambh (3* Standard)",
          description:
            "Proceed to Ayodhya for Shri Ram Janmabhoomi darshan and local temples with overnight stay at Hotel Trimrooms Shubharambh (3* Standard) including Dinner + Breakfast."
        },
        {
          day: "7th Night",
          title: "Lucknow Overnight Stay & Departure",
          description:
            "Continue to Lucknow for your 7th night stay and convenient onward departure."
        }
      ],
      itineraryNotes: [
        "Meal Plan: Dinner + Breakfast included as specified across Varanasi, Bodhgaya, Prayagraj, and Ayodhya stays.",
        "Hotel categories and room configurations (Deluxe Rooms, extra bed/mattress for family/group sizes) are customized per travel dates — contact us on WhatsApp for pricing."
      ]
    },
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
    },
    {
      title: "Tsomgo Lake Alpine Pass",
      category: "Domestic",
      location: "East Sikkim, India",
      image: "assets/images/dest-sikkim.jpg",
      alt: "Turquoise glacial Tsomgo Lake surrounded by snow-dusted Sikkim peaks"
    },
    {
      title: "Shri Kedarnath Himalayan Shrine",
      category: "Domestic",
      location: "Uttarakhand (Char Dham), India",
      image: "assets/images/dest-chardham.jpg",
      alt: "Ancient stone Kedarnath Temple set against Himalayan mountain slopes"
    },
    {
      title: "Varanasi Dashashwamedh Ganga Aarti",
      category: "Domestic",
      location: "Varanasi, India",
      image: "assets/images/dest-varanasi.jpg",
      alt: "Illuminated evening Ganga Aarti and boats at Dashashwamedh Ghat in Varanasi"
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
