import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HotelListing from './Hotels/HotelListing';
import HotelDetails from './Hotels/HotelDetails';
import UserProfile from './Hotels/UserProfile';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Navigation Bar */}
        <nav className="bg-gradient-to-r from-indigo-600 to-blue-600 shadow-lg sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <Link
  to="/hotels"
  className="text-2xl font-bold text-white hover:text-gray-100 transition flex items-center gap-2"
>
  <img
    src="https://www.reshot.com/preview-assets/icons/RE94SX2WQV/hotel-RE94SX2WQV.svg"
    alt="Hotel"
    className="w-3 h-3"
  />
  <span>HotelBooking</span>
</Link>
              
              <div className="flex gap-6 items-center">
                <Link 
                  to="/hotels" 
                  className="text-white hover:text-gray-200 font-semibold transition"
                >
                  Browse Hotels
                </Link>
                <Link 
                  to="/profile" 
                  className="text-white hover:text-gray-200 font-semibold transition"
                >
                  My Bookings
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/hotels" element={<HotelListing />} />
          <Route path="/hotel/:id" element={<HotelDetails />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/" element={<HotelListing />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
