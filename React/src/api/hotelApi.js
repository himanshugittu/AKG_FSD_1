const API_BASE = "https://demohotelsapi.pythonanywhere.com";

// Mock data for testing when real API fails
const MOCK_HOTELS = [
  {
    id: 1,
    name: "Luxury Plaza Hotel",
    city: "New York",
    country: "USA",
    price_per_night: 250,
    rating: 4.8,
    review_count: 342,
    description: "5-star luxury hotel in the heart of Manhattan with stunning city views",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop",
    amenities: "WiFi, Gym, Pool, Spa, Restaurant, Bar, Concierge",
    room_type: "Deluxe Suite",
    rooms_available: 25,
    check_in_time: "2:00 PM",
    check_out_time: "12:00 PM",
    phone: "+1-212-555-0100",
    email: "info@luxuryplaza.com"
  },
  {
    id: 2,
    name: "Seaside Resort",
    city: "Miami",
    country: "USA",
    price_per_night: 180,
    rating: 4.6,
    review_count: 298,
    description: "Beachfront resort with water sports and tropical vibes",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop",
    amenities: "Beach Access, WiFi, Pool, Water Sports, Restaurant",
    room_type: "Ocean View Room",
    rooms_available: 40,
    check_in_time: "3:00 PM",
    check_out_time: "11:00 AM",
    phone: "+1-305-555-0200",
    email: "info@seasideresort.com"
  },
  {
    id: 3,
    name: "Mountain Lodge",
    city: "Denver",
    country: "USA",
    price_per_night: 120,
    rating: 4.5,
    review_count: 215,
    description: "Cozy mountain retreat with hiking trails and scenic views",
    image: "https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=400&h=300&fit=crop",
    amenities: "Fireplace, Hiking, WiFi, Restaurant, Bar",
    room_type: "Standard Room",
    rooms_available: 30,
    check_in_time: "2:00 PM",
    check_out_time: "12:00 PM",
    phone: "+1-303-555-0300",
    email: "info@mountainlodge.com"
  },
  {
    id: 4,
    name: "Urban Boutique Hotel",
    city: "Los Angeles",
    country: "USA",
    price_per_night: 200,
    rating: 4.7,
    review_count: 412,
    description: "Modern boutique hotel with contemporary design and excellent service",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
    amenities: "WiFi, Gym, Rooftop Bar, Restaurant, Concierge",
    room_type: "Modern Suite",
    rooms_available: 20,
    check_in_time: "2:00 PM",
    check_out_time: "12:00 PM",
    phone: "+1-213-555-0400",
    email: "info@urbanboutique.com"
  },
  {
    id: 5,
    name: "Historic Inn",
    city: "Boston",
    country: "USA",
    price_per_night: 150,
    rating: 4.4,
    review_count: 189,
    description: "Charming historic inn with colonial architecture near downtown",
    image: "https://images.unsplash.com/photo-1603918260157-5f2ca2d2d8a1?w=400&h=300&fit=crop",
    amenities: "WiFi, Restaurant, Library, Courtyard",
    room_type: "Colonial Room",
    rooms_available: 15,
    check_in_time: "3:00 PM",
    check_out_time: "11:00 AM",
    phone: "+1-617-555-0500",
    email: "info@historicinn.com"
  },
  {
    id: 6,
    name: "Tech Hub Hotel",
    city: "San Francisco",
    country: "USA",
    price_per_night: 280,
    rating: 4.9,
    review_count: 567,
    description: "Innovation-focused hotel with co-working spaces and tech amenities",
    image: "https://images.unsplash.com/photo-1559329007-40790c9fdf4a?w=400&h=300&fit=crop",
    amenities: "WiFi, Co-working, Gym, Restaurant, Tech Support",
    room_type: "Executive Suite",
    rooms_available: 18,
    check_in_time: "2:00 PM",
    check_out_time: "12:00 PM",
    phone: "+1-415-555-0600",
    email: "info@techhubhotel.com"
  }
];
function normalizeHotel(hotel) {
  const [city, ...rest] = (hotel.location || "").split(",");
  return {
    id: hotel.id,
    name: hotel.name,
    city: city ? city.trim() : hotel.location || "Unknown",
    country: rest.length ? rest.join(",").trim() : "India",
    price_per_night: parseFloat(hotel.price) || 0,
    rating: hotel.rating,
    review_count: null,
    description: hotel.description,
    image: hotel.thumbnail,
    photos: hotel.photos || [],
    amenities: null,
    room_type: null,
    rooms_available: null,
    check_in_time: null,
    check_out_time: null,
    phone: null,
    email: null
  };
}

export const hotelApi = {
  // Fetch all hotels
  getHotels: async () => {
    try {
      const response = await fetch(`${API_BASE}/hotels/`);
      if (!response.ok) throw new Error("Failed to fetch hotels");
      let data = await response.json();
      
      console.log("✅ Real API Response:", data);
      
      // Handle different response formats
     let hotels = [];
      if (Array.isArray(data)) {
        hotels = data;
      } else if (data.data && Array.isArray(data.data)) {
        hotels = data.data;
      } else if (data.results && Array.isArray(data.results)) {
        hotels = data.results;
      } else if (data.hotels && Array.isArray(data.hotels)) {
        hotels = data.hotels;
      }
      
      if (hotels.length > 0) {
        console.log("✅ Using real API data");
        return hotels.map(normalizeHotel);
      }
      
      console.log("⚠️ Real API returned no data, using mock data");
      return MOCK_HOTELS;
    } catch (error) {
      console.error("❌ API Error:", error);
      console.log("📦 Falling back to mock data");
      return MOCK_HOTELS;
    }
  },

  // Fetch single hotel by ID
  getHotelById: async (id) => {
    try {
      const response = await fetch(`${API_BASE}/hotels/${id}/`);
      if (!response.ok) throw new Error("Hotel not found");
      return await response.json();
    } catch (error) {
      console.error("Error fetching hotel:", error);
      return MOCK_HOTELS.find(h => h.id === parseInt(id)) || MOCK_HOTELS[0];
    }
  },

  // Search hotels by name
  searchHotels: async (query) => {
    try {
      const response = await fetch(`${API_BASE}/hotels/?search=${query}`);
      if (!response.ok) throw new Error("Search failed");
      let data = await response.json();
      
      let hotels = [];
      if (Array.isArray(data)) {
        hotels = data;
      } else if (data.results && Array.isArray(data.results)) {
        hotels = data.results;
      } else if (data.hotels && Array.isArray(data.hotels)) {
        hotels = data.hotels;
      }
      
      return hotels.length > 0 ? hotels : MOCK_HOTELS;
    } catch (error) {
      console.error("Error searching hotels:", error);
      return MOCK_HOTELS;
    }
  }
};
