const dayjs = require("dayjs");
const User = require("../models/User");
const Place = require("../models/Place");
const Booking = require("../models/Booking");

const seedDatabase = async () => {
  // Clear existing data to allow fresh seeding with new listings
  await Booking.deleteMany({});
  await Place.deleteMany({});
  await User.deleteMany({});

  const demoUser = await User.create({
    name: "Demo Host",
    email: "demo@staycation.test",
    password: "password123",
    picture:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
  });

  const samplePlaces = [
    {
      title: "Sunset Loft in the City",
      address: "123 Skyline Avenue, San Francisco, CA",
      photos: [
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=1200&fit=crop",
      ],
      description:
        "A vibrant loft with sweeping skyline views, perfect for a weekend getaway in the heart of the city.",
      perks: ["wifi", "parking", "tv", "air conditioning"],
      extraInfo:
        "Complimentary welcome basket and access to the rooftop lounge.",
      maxGuests: 2,
      price: 220,
    },
    {
      title: "Cozy Cabin by the Lake",
      address: "48 Pinecone Trail, Lake Placid, NY",
      photos: [
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=1200&fit=crop",
      ],
      description:
        "Rustic cabin with modern touches tucked away among the pines, steps from crystal-clear waters.",
      perks: ["wifi", "fireplace", "pets", "kitchen"],
      extraInfo:
        "Kayaks and firewood provided. Cell coverage can be spotty—perfect for unplugging.",
      maxGuests: 4,
      price: 180,
    },
    {
      title: "Mediterranean Villa Retreat",
      address: "Via del Mare 7, Amalfi, Italy",
      photos: [
        "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&fit=crop",
      ],
      description:
        "Elegant villa perched above the Amalfi Coast with infinity pool and panoramic sea vistas.",
      perks: ["wifi", "pool", "parking", "air conditioning", "bbq"],
      extraInfo: "Daily breakfast prepared by a local chef is included.",
      maxGuests: 6,
      price: 520,
    },
    {
      title: "Beachfront Paradise Suite",
      address: "Ocean Drive 245, Miami Beach, FL",
      photos: [
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&fit=crop",
      ],
      description:
        "Stunning beachfront apartment with direct access to white sand beaches and turquoise waters. Wake up to ocean views every morning.",
      perks: ["wifi", "parking", "tv", "air conditioning", "pool", "bbq"],
      extraInfo: "Beach chairs, umbrellas, and towels provided. Walking distance to restaurants and nightlife.",
      maxGuests: 4,
      price: 350,
    },
    {
      title: "Alpine Mountain Chalet",
      address: "Aspen Mountain Road 12, Aspen, CO",
      photos: [
        "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1200&fit=crop",
      ],
      description:
        "Luxurious ski-in/ski-out chalet with panoramic mountain views. Perfect for winter sports enthusiasts and summer hikers alike.",
      perks: ["wifi", "parking", "fireplace", "kitchen", "tv", "pets"],
      extraInfo: "Ski equipment storage and boot warmers included. Hot tub on the deck with mountain views.",
      maxGuests: 8,
      price: 450,
    },
    {
      title: "Downtown Modern Studio",
      address: "Broadway 789, New York, NY",
      photos: [
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&fit=crop",
      ],
      description:
        "Sleek, minimalist studio in the heart of Manhattan. Perfect for solo travelers or couples exploring the city that never sleeps.",
      perks: ["wifi", "tv", "air conditioning", "kitchen"],
      extraInfo: "Steps from subway, restaurants, and Broadway theaters. Building has 24/7 doorman.",
      maxGuests: 2,
      price: 180,
    },
    {
      title: "Countryside Farmhouse",
      address: "Rural Route 5, Tuscany, Italy",
      photos: [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&fit=crop",
      ],
      description:
        "Charming 18th-century farmhouse surrounded by rolling vineyards and olive groves. Experience authentic Italian countryside living.",
      perks: ["wifi", "parking", "kitchen", "fireplace", "bbq", "pets"],
      extraInfo: "Fresh produce from the garden available. Wine tasting tours can be arranged.",
      maxGuests: 6,
      price: 280,
    },
    {
      title: "Luxury Penthouse with Rooftop",
      address: "Beverly Hills Drive 1001, Los Angeles, CA",
      photos: [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&fit=crop",
      ],
      description:
        "Ultra-modern penthouse featuring floor-to-ceiling windows, private rooftop terrace with pool, and 360-degree city views.",
      perks: ["wifi", "parking", "pool", "tv", "air conditioning", "bbq"],
      extraInfo: "Concierge service available. Valet parking included. Rooftop features outdoor kitchen and fire pit.",
      maxGuests: 4,
      price: 650,
    },
    {
      title: "Historic Brownstone",
      address: "Park Slope Avenue 456, Brooklyn, NY",
      photos: [
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&fit=crop",
      ],
      description:
        "Beautifully restored 19th-century brownstone with original architectural details. Located in one of Brooklyn's most charming neighborhoods.",
      perks: ["wifi", "parking", "kitchen", "tv", "fireplace"],
      extraInfo: "Original hardwood floors and crown molding. Tree-lined street with excellent restaurants nearby.",
      maxGuests: 5,
      price: 240,
    },
    {
      title: "Tropical Bungalow",
      address: "Beach Road, Maui, HI",
      photos: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&fit=crop",
      ],
      description:
        "Authentic Hawaiian bungalow steps from pristine beaches. Open-air design with tropical gardens and outdoor shower.",
      perks: ["wifi", "parking", "kitchen", "bbq", "pets"],
      extraInfo: "Snorkel gear and beach towels provided. Local fruit trees on property. Perfect for sunset watching.",
      maxGuests: 4,
      price: 320,
    },
    {
      title: "Ski Resort Condo",
      address: "Mountain View Lodge 88, Whistler, BC",
      photos: [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&fit=crop",
      ],
      description:
        "Cozy slopeside condo with ski-in/ski-out access. Modern amenities meet mountain charm in this perfect winter getaway.",
      perks: ["wifi", "parking", "fireplace", "kitchen", "tv"],
      extraInfo: "Ski locker and boot dryers included. Walking distance to village restaurants and shops.",
      maxGuests: 6,
      price: 380,
    },
    {
      title: "Desert Oasis Retreat",
      address: "Cactus Lane 33, Sedona, AZ",
      photos: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&fit=crop",
      ],
      description:
        "Stunning adobe-style home with panoramic red rock views. Private hot tub under the stars and meditation garden.",
      perks: ["wifi", "parking", "kitchen", "bbq", "pets", "fireplace"],
      extraInfo: "Yoga mats and meditation cushions provided. Hiking trail maps available. Perfect for spiritual retreats.",
      maxGuests: 4,
      price: 290,
    },
    {
      title: "Treehouse Adventure",
      address: "Forest Path 7, Portland, OR",
      photos: [
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&fit=crop",
      ],
      description:
        "Unique elevated treehouse nestled in old-growth forest. Experience nature like never before in this magical woodland escape.",
      perks: ["wifi", "kitchen", "fireplace"],
      extraInfo: "Composting toilet. Solar-powered. Perfect for eco-conscious travelers. Wildlife viewing from the deck.",
      maxGuests: 2,
      price: 150,
    },
    {
      title: "Waterfront Houseboat",
      address: "Marina Dock 12, Seattle, WA",
      photos: [
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&fit=crop",
      ],
      description:
        "Charming floating home with stunning Puget Sound views. Watch seaplanes land and ferries pass by from your private deck.",
      perks: ["wifi", "kitchen", "tv", "parking"],
      extraInfo: "Kayaks available for guest use. Walking distance to Pike Place Market. Unique Seattle experience!",
      maxGuests: 3,
      price: 200,
    },
    {
      title: "Minimalist Zen Apartment",
      address: "Shibuya District, Tokyo, Japan",
      photos: [
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&fit=crop",
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&fit=crop",
      ],
      description:
        "Tiny but perfectly designed apartment in the heart of Tokyo. Experience authentic Japanese living with modern comforts.",
      perks: ["wifi", "kitchen", "tv", "air conditioning"],
      extraInfo: "Traditional tatami sleeping area. Steps from Shibuya crossing. Pocket WiFi included.",
      maxGuests: 2,
      price: 120,
    },
  ].map((place) => ({
    ...place,
    owner: demoUser._id,
  }));

  const createdPlaces = await Place.insertMany(samplePlaces);

  const checkInDate = dayjs().add(7, "day");
  const checkOutDate = dayjs().add(10, "day");
  const nights = checkOutDate.diff(checkInDate, "day");

  const sampleBooking = {
    user: demoUser._id,
    place: createdPlaces[0]._id,
    checkIn: checkInDate.toDate(),
    checkOut: checkOutDate.toDate(),
    name: "Demo Guest",
    phone: "+1 (555) 867-5309",
    price: nights * (createdPlaces[0].price ?? 0),
  };

  await Booking.create(sampleBooking);

  console.log(`Seeded demo user (demo@staycation.test / password123) and ${createdPlaces.length} sample listings.`);
};

module.exports = { seedDatabase };


