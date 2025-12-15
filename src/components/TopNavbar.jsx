import { MoreVertical } from "lucide-react";
import logo from "../assets/logo.png";
const TopNavbar = ({ logo: propLogo }) => {
  const displayLogo = propLogo || logo;
  return (
    <div className="bg-white border-b border-[#E2E8F0] px-4 lg:px-6 py-3 flex items-center justify-between sticky top-0 z-50">
      {/* Logo Section */}
      <div className="flex items-center gap-2 w-64">
        <img src={displayLogo} alt="Pi360 Logo" className="h-8" />
      </div>

      {/* Centered Navigation Links */}
      <nav className="hidden md:flex  items-center gap-20 absolute left-1/2 transform -translate-x-1/2">
        <a
          href="#"
          className="text-gray-900 font-medium border-b-2 border-transparent hover:border-gray-900 transition-colors"
        >
          Home
        </a>
        <a
          href="#"
          className="text-gray-500 hover:text-gray-900 font-medium transition-colors"
        >
          Institutions
        </a>
        <a
          href="#"
          className="text-gray-500 hover:text-gray-900 font-medium transition-colors"
        >
          Message
        </a>
      </nav>

      {/* Right Side Options */}
      <div className="flex items-center justify-end w-64">
        <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
          <MoreVertical className="w-5 h-5 text-gray-500" />
        </button>
      </div>
    </div>
  );
};

export default TopNavbar;
