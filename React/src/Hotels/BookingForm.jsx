import { useState } from "react";
import { useForm } from "react-hook-form";

export default function BookingForm({ hotel }) {
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingData, setBookingData] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      checkInDate: "",
      checkOutDate: "",
      rooms: 1,
      guests: 1,
      specialRequests: "",
    },
  });

  const checkInDate = watch("checkInDate");
  const checkOutDate = watch("checkOutDate");
  const rooms = watch("rooms");

  const calculateTotal = () => {
    if (!checkInDate || !checkOutDate) return 0;
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const price = parseFloat(hotel.price_per_night) || 0;
    return nights * rooms * price;
  };

  const total = calculateTotal();

  const onSubmit = async (data) => {
    try {
      // Simulate API call - in real app, send to backend
      const bookingDetails = {
        ...data,
        hotelId: hotel.id,
        hotelName: hotel.name,
        totalAmount: total,
        bookingDate: new Date().toISOString(),
      };

      // Save to localStorage for demonstration
      const existingBookings = JSON.parse(localStorage.getItem("bookings")) || [];
      existingBookings.push(bookingDetails);
      localStorage.setItem("bookings", JSON.stringify(existingBookings));

      setBookingData(bookingDetails);
      setBookingSuccess(true);

      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setBookingSuccess(false);
        reset();
      }, 5000);
    } catch (error) {
      console.error("Booking error:", error);
    }
  };

  return (
    <div className="mt-6 bg-white rounded-lg shadow-lg p-6 sticky top-96">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Complete Your Booking</h3>

      {bookingSuccess && (
        <div className="mb-6 p-4 bg-green-100 border-2 border-green-500 text-green-700 rounded-lg">
          <p className="font-bold mb-2">✓ Booking Confirmed!</p>
          <p className="text-sm">
            Confirmation has been sent to {bookingData?.email}
          </p>
          <p className="text-xs text-green-600 mt-2">
            Booking ID: #{Math.floor(Math.random() * 1000000)}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* First Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            First Name *
          </label>
          <input
            type="text"
            {...register("firstName", { required: "First name is required" })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="John"
          />
          {errors.firstName && (
            <p className="text-red-600 text-xs mt-1">{errors.firstName.message}</p>
          )}
        </div>

        {/* Last Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Last Name *
          </label>
          <input
            type="text"
            {...register("lastName", { required: "Last name is required" })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="Doe"
          />
          {errors.lastName && (
            <p className="text-red-600 text-xs mt-1">{errors.lastName.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Email *
          </label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address",
              },
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="john@example.com"
          />
          {errors.email && (
            <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Phone *
          </label>
          <input
            type="tel"
            {...register("phone", {
              required: "Phone is required",
              pattern: {
                value: /^[0-9]{10,}$/,
                message: "Phone must be at least 10 digits",
              },
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="1234567890"
          />
          {errors.phone && (
            <p className="text-red-600 text-xs mt-1">{errors.phone.message}</p>
          )}
        </div>

        {/* Check-in Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Check-in Date *
          </label>
          <input
            type="date"
            {...register("checkInDate", { required: "Check-in date is required" })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          {errors.checkInDate && (
            <p className="text-red-600 text-xs mt-1">{errors.checkInDate.message}</p>
          )}
        </div>

        {/* Check-out Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Check-out Date *
          </label>
          <input
            type="date"
            {...register("checkOutDate", { required: "Check-out date is required" })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          {errors.checkOutDate && (
            <p className="text-red-600 text-xs mt-1">{errors.checkOutDate.message}</p>
          )}
        </div>

        {/* Rooms */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Number of Rooms *
          </label>
          <input
            type="number"
            min="1"
            {...register("rooms", { required: "Number of rooms is required" })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          {errors.rooms && (
            <p className="text-red-600 text-xs mt-1">{errors.rooms.message}</p>
          )}
        </div>

        {/* Guests */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Number of Guests *
          </label>
          <input
            type="number"
            min="1"
            {...register("guests", { required: "Number of guests is required" })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          {errors.guests && (
            <p className="text-red-600 text-xs mt-1">{errors.guests.message}</p>
          )}
        </div>

        {/* Special Requests */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Special Requests
          </label>
          <textarea
            {...register("specialRequests")}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="Any special requests..."
            rows="3"
          />
        </div>

        {/* Price Breakdown */}
        {checkInDate && checkOutDate && (
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <div className="flex justify-between mb-2">
              <span className="text-gray-700">Price per night:</span>
              <span className="font-semibold">${parseFloat(hotel.price_per_night || 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-700">Rooms:</span>
              <span className="font-semibold">{rooms}</span>
            </div>
            <div className="flex justify-between mb-3 pb-3 border-b border-indigo-300">
              <span className="text-gray-700">Nights:</span>
              <span className="font-semibold">
                {Math.ceil((new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24))}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-lg font-bold text-gray-900">Total:</span>
              <span className="text-2xl font-bold text-indigo-600">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition duration-300"
        >
          Confirm Booking
        </button>

        <p className="text-xs text-gray-500 text-center">
          By booking, you agree to our terms and conditions
        </p>
      </form>
    </div>
  );
}
