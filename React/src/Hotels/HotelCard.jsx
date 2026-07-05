export default function HotelCard({ hotel, onViewDetails }) {
  const rating = parseFloat(hotel.rating) || 0;
  const price = parseFloat(hotel.price_per_night) || 0;

  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        {hotel.image ? (
          <img
            src={hotel.image}
            alt={hotel.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-400 to-blue-500 text-white text-5xl">
            🏨
          </div>
        )}

        {/* Gradient overlay for badge legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Price Badge */}
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur text-gray-900 px-3 py-1 rounded-full text-sm font-bold shadow-sm">
          ${price.toFixed(0)}
          <span className="text-xs font-normal text-gray-500">/night</span>
        </div>

        {/* Rating badge on image */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full text-xs font-semibold text-gray-800 shadow-sm">
          <span className="text-yellow-500">★</span>
          {rating.toFixed(1)}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-0.5 truncate">
          {hotel.name || "Hotel"}
        </h3>

        <p className="flex items-center gap-1 text-gray-500 text-sm mb-3">
          <span>📍</span>
          <span className="truncate">
            {hotel.city || "Location"}
            {hotel.country ? `, ${hotel.country}` : ""}
          </span>
        </p>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {hotel.description || "No description available"}
        </p>

        {hotel.amenities && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {hotel.amenities.split(",").slice(0, 3).map((amenity, i) => (
              <span
                key={i}
                className="text-xs bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full font-medium"
              >
                {amenity.trim()}
              </span>
            ))}
          </div>
        )}

        <button
          onClick={onViewDetails}
          className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-semibold rounded-xl transition-all duration-300 text-sm shadow-sm hover:shadow-md"
        >
          View Details & Book
        </button>
      </div>
    </div>
  );
}