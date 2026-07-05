import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { hotelApi } from "../api/hotelApi";
import BookingForm from "./BookingForm";

export default function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  useEffect(() => {
    fetchHotelDetails();
  }, [id]);

  const fetchHotelDetails = async () => {
    try {
      setLoading(true);
      const data = await hotelApi.getHotelById(id);
      setHotel(data);
      setError(null);
    } catch (err) {
      setError("Failed to load hotel details. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Oops!</h2>
          <p className="text-gray-600 mb-6">{error || "Hotel not found"}</p>
          <button
            onClick={() => navigate("/hotels")}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition"
          >
            Back to Hotels
          </button>
        </div>
      </div>
    );
  }

  const rating = parseFloat(hotel.rating) || 0;
  const price = parseFloat(hotel.price_per_night) || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate("/hotels")}
          className="mb-6 px-4 py-2 bg-white hover:bg-gray-100 text-gray-800 font-semibold rounded-lg shadow transition flex items-center gap-2"
        >
          ← Back to Hotels
        </button>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Hotel Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Hotel Image */}
              <div className="relative bg-gradient-to-br from-indigo-400 to-blue-500 h-96 flex items-center justify-center overflow-hidden">
                {hotel.image ? (
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-white text-center">
                    <div className="text-9xl">🏨</div>
                  </div>
                )}
              </div>

              {/* Hotel Info */}
              <div className="p-6">
                {/* Name and Location */}
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                  {hotel.name}
                </h1>
                <p className="text-lg text-gray-600 mb-4">
                  📍 {hotel.city}, {hotel.country}
                </p>

                {/* Rating */}
                <div className="flex items-center mb-6">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-2xl">
                        {i < Math.round(rating) ? "★" : "☆"}
                      </span>
                    ))}
                  </div>
                  <span className="ml-3 text-lg font-semibold text-gray-700">
                    {rating.toFixed(1)} ({hotel.review_count || 0} reviews)
                  </span>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    About this hotel
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {hotel.description || "No description available"}
                  </p>
                </div>

                {/* Amenities */}
                {hotel.amenities && (
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">
                      Amenities
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {hotel.amenities.split(",").map((amenity, i) => (
                        <div
                          key={i}
                          className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 text-gray-700"
                        >
                          ✓ {amenity.trim()}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Hotel Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-gray-50 p-4 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-600">Room Type</p>
                    <p className="text-lg font-bold text-gray-800">
                      {hotel.room_type || "Standard"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Rooms Available</p>
                    <p className="text-lg font-bold text-gray-800">
                      {hotel.rooms_available || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Check-in</p>
                    <p className="text-lg font-bold text-gray-800">
                      {hotel.check_in_time || "2:00 PM"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Check-out</p>
                    <p className="text-lg font-bold text-gray-800">
                      {hotel.check_out_time || "12:00 PM"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Form */}
          <div>
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
              {/* Price Display */}
              <div className="mb-6 pb-6 border-b">
                <p className="text-gray-600 text-sm mb-2">Price per night</p>
                <p className="text-4xl font-bold text-indigo-600">
                  ${price.toFixed(2)}
                </p>
              </div>

              {/* Book Now Button */}
              <button
                onClick={() => setShowBookingForm(!showBookingForm)}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg rounded-lg transition mb-4"
              >
                {showBookingForm ? "Hide Booking Form" : "Book Now"}
              </button>

              {/* Contact */}
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-600 mb-2">Need help?</p>
                <p className="text-gray-800 font-semibold">
                  {hotel.phone || "Contact us"}
                </p>
                <p className="text-sm text-gray-600">
                  {hotel.email || "info@hotel.com"}
                </p>
              </div>
            </div>

            {/* Booking Form */}
            {showBookingForm && <BookingForm hotel={hotel} />}
          </div>
        </div>
      </div>
    </div>
  );
}
