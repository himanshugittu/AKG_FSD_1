import { useState, useEffect } from "react";
import { hotelApi } from "../api/hotelApi";
import HotelCard from "./HotelCard";
import { useNavigate } from "react-router-dom";

export default function HotelListing() {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [priceFilter, setPriceFilter] = useState({ min: 0, max: 10000 });
  const navigate = useNavigate();

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      setLoading(true);
      const data = await hotelApi.getHotels();
      console.log("Fetched hotels:", data);
      
      // If real API returns empty, use fallback mock data
      const hotelsToUse = (Array.isArray(data) && data.length > 0) ? data : [];
      
      setHotels(hotelsToUse);
      setFilteredHotels(hotelsToUse);
      setError(null);
    } catch (err) {
      setError("Failed to load hotels. Please try again.");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    filterAndSortHotels();
  }, [searchTerm, sortBy, priceFilter, hotels]);

  const filterAndSortHotels = () => {
    let filtered = hotels.filter((hotel) => {
      const matchesSearch =
        hotel.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hotel.city?.toLowerCase().includes(searchTerm.toLowerCase());
      const price = parseFloat(hotel.price_per_night) || 0;
      const matchesPrice = price >= priceFilter.min && price <= priceFilter.max;
      return matchesSearch && matchesPrice;
    });

    // Sort hotels
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price_low":
          return (parseFloat(a.price_per_night) || 0) - (parseFloat(b.price_per_night) || 0);
        case "price_high":
          return (parseFloat(b.price_per_night) || 0) - (parseFloat(a.price_per_night) || 0);
        case "rating":
          return (parseFloat(b.rating) || 0) - (parseFloat(a.rating) || 0);
        case "name":
        default:
          return (a.name || "").localeCompare(b.name || "");
      }
    });

    setFilteredHotels(filtered);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-3 drop-shadow-lg">
            ✨ Find Your Perfect Hotel
          </h1>
          <p className="text-gray-200 text-xl">Discover amazing hotels at great prices</p>
        </div>

        {/* Filters Section */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 mb-10 border border-white/20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Search */}
            <div>
              <label className="block text-sm font-bold text-white mb-2">
                🔍 Search Hotels or City
              </label>
              <input
                type="text"
                placeholder="Enter hotel name or city..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2.5 border-2 border-white/30 rounded-lg bg-white/10 text-white placeholder-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition backdrop-blur"
              />
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-bold text-white mb-2">
                ↕️ Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2.5 border-2 border-white/30 rounded-lg bg-white/10 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition backdrop-blur"
              >
                <option className="bg-gray-900" value="name">Hotel Name</option>
                <option className="bg-gray-900" value="price_low">Price: Low to High</option>
                <option className="bg-gray-900" value="price_high">Price: High to Low</option>
                <option className="bg-gray-900" value="rating">Rating: High to Low</option>
              </select>
            </div>

            {/* Min Price */}
            <div>
              <label className="block text-sm font-bold text-white mb-2">
                💰 Min Price: ${priceFilter.min}
              </label>
              <input
                type="range"
                min="0"
                max="10000"
                step="100"
                value={priceFilter.min}
                onChange={(e) =>
                  setPriceFilter({ ...priceFilter, min: parseInt(e.target.value) })
                }
                className="w-full h-2 bg-white/30 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            {/* Max Price */}
            <div>
              <label className="block text-sm font-bold text-white mb-2">
                💰 Max Price: ${priceFilter.max}
              </label>
              <input
                type="range"
                min="0"
                max="10000"
                step="100"
                value={priceFilter.max}
                onChange={(e) =>
                  setPriceFilter({ ...priceFilter, max: parseInt(e.target.value) })
                }
                className="w-full h-2 bg-white/30 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>
          </div>

          <button
            onClick={() => {
              setSearchTerm("");
              setSortBy("name");
              setPriceFilter({ min: 0, max: 10000 });
            }}
            className="mt-6 px-6 py-2.5 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-bold rounded-lg transition shadow-lg"
          >
            🔄 Reset Filters
          </button>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-center">
          <p className="text-2xl font-bold text-white">
            Found <span className="text-purple-400">{filteredHotels.length}</span> hotel{filteredHotels.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border-2 border-red-500 text-red-200 rounded-lg backdrop-blur">
            ⚠️ {error}
            <button
              onClick={fetchHotels}
              className="ml-4 px-4 py-1 bg-red-600 hover:bg-red-700 text-white rounded font-semibold"
            >
              Retry
            </button>
          </div>
        )}

        {/* Hotels Grid - Better Spacing */}
        {filteredHotels.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredHotels.map((hotel) => (
              <HotelCard
                key={hotel.id}
                hotel={hotel}
                onViewDetails={() => navigate(`/hotel/${hotel.id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white/5 rounded-2xl border-2 border-white/10 backdrop-blur">
            <p className="text-2xl text-gray-300 mb-4">❌ No hotels found</p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSortBy("name");
                setPriceFilter({ min: 0, max: 10000 });
              }}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-lg transition shadow-lg"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
