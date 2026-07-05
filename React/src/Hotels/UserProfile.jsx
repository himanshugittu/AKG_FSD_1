import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function UserProfile() {
  const [bookings, setBookings] = useState([]);
  const [userProfile, setUserProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = () => {
    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(storedBookings);

    if (storedBookings.length > 0) {
      const lastBooking = storedBookings[storedBookings.length - 1];
      setUserProfile({
        name: `${lastBooking.firstName} ${lastBooking.lastName}`,
        email: lastBooking.email,
        phone: lastBooking.phone,
        totalBookings: storedBookings.length,
      });
    }
  };

  const cancelBooking = (index) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      const updatedBookings = bookings.filter((_, i) => i !== index);
      setBookings(updatedBookings);
      localStorage.setItem("bookings", JSON.stringify(updatedBookings));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/hotels")}
            className="mb-4 px-4 py-2 bg-white hover:bg-gray-100 text-gray-800 font-semibold rounded-lg shadow transition flex items-center gap-2"
          >
            ← Back to Hotels
          </button>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            My Profile & Bookings
          </h1>
          <p className="text-gray-600 text-lg">Manage your hotel bookings</p>
        </div>

        {/* Profile Section */}
        {userProfile && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <p className="text-gray-600 text-sm mb-1">Name</p>
                <p className="text-2xl font-bold text-gray-900">{userProfile.name}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">Email</p>
                <p className="text-lg text-gray-800 break-all">{userProfile.email}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">Phone</p>
                <p className="text-lg text-gray-800">{userProfile.phone}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Bookings</p>
                <p className="text-3xl font-bold text-indigo-600">
                  {userProfile.totalBookings}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Bookings Section */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Your Bookings ({bookings.length})
          </h2>

          {bookings.length > 0 ? (
            <div className="space-y-4">
              {bookings.map((booking, index) => {
                const checkIn = new Date(booking.checkInDate);
                const checkOut = new Date(booking.checkOutDate);
                const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
                const bookingDate = new Date(booking.bookingDate);

                return (
                  <div
                    key={index}
                    className="border-2 border-gray-200 rounded-lg p-6 hover:shadow-lg transition"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-gray-600 text-sm mb-1">Hotel</p>
                        <p className="text-xl font-bold text-gray-900">
                          {booking.hotelName}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm mb-1">Booking Date</p>
                        <p className="text-lg text-gray-800">
                          {bookingDate.toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm mb-1">Duration</p>
                        <p className="text-lg text-gray-800">{nights} nights</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm mb-1">Total Amount</p>
                        <p className="text-2xl font-bold text-indigo-600">
                          ${booking.totalAmount.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Booking Details */}
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                          <p className="text-gray-600 text-sm mb-1">Check-in</p>
                          <p className="font-semibold text-gray-800">
                            {checkIn.toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600 text-sm mb-1">Check-out</p>
                          <p className="font-semibold text-gray-800">
                            {checkOut.toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600 text-sm mb-1">Rooms</p>
                          <p className="font-semibold text-gray-800">{booking.rooms}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 text-sm mb-1">Guests</p>
                          <p className="font-semibold text-gray-800">{booking.guests}</p>
                        </div>
                      </div>

                      {booking.specialRequests && (
                        <div className="mt-4 pt-4 border-t border-gray-300">
                          <p className="text-gray-600 text-sm mb-1">Special Requests</p>
                          <p className="text-gray-800">{booking.specialRequests}</p>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          alert(
                            `Booking ID: #${Math.floor(Math.random() * 1000000)}\n\nConfirmation sent to ${booking.email}`
                          )
                        }
                        className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => cancelBooking(index)}
                        className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition"
                      >
                        Cancel Booking
                      </button>
                      <button
                        onClick={() => navigate("/hotels")}
                        className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-lg transition"
                      >
                        Book Another Hotel
                      </button>
                    </div>

                    {/* Status Badge */}
                    <div className="mt-4">
                      {new Date() < checkIn ? (
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-800 font-semibold rounded-full text-sm">
                          ✓ Upcoming
                        </span>
                      ) : new Date() < checkOut ? (
                        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 font-semibold rounded-full text-sm">
                          🏨 Ongoing
                        </span>
                      ) : (
                        <span className="inline-block px-3 py-1 bg-gray-100 text-gray-800 font-semibold rounded-full text-sm">
                          ✓ Completed
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-2xl text-gray-500 mb-6">No bookings yet</p>
              <button
                onClick={() => navigate("/hotels")}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition"
              >
                Browse Hotels
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
