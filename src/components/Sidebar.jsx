import { X } from "lucide-react";

import dashLogo from "../assets/logo/dashboard.png";
import { menuItems } from "../constants/data";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {


  return (
    <>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[55] lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div
        className={`fixed inset-y-0 left-0 lg:static z-[60] w-64 bg-white lg:bg-[#F8FAFC] border-r border-[#E2E8F0] transform transition-transform duration-300 ease-in-out ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
      >
        {/* Mobile Header for Sidebar (Close Button) */}
        <div className="flex items-center justify-between p-4 lg:hidden border-b border-[#E2E8F0]">
          <span className="font-bold text-lg">Menu</span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-1 text-gray-500 hover:bg-gray-100 rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="p-4 pt-6">
          <div className="flex items-center gap-3 px-3 py-2.5 mb-6">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0">
              <img src={dashLogo} alt="logo" />
            </div>
            <span className="font-bold text-gray-800 text-sm whitespace-nowrap text-[18px]">
              EduDashboard
            </span>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item, idx) => (
              <button
                key={idx}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${item.active
                  ? "bg-blue-50 text-blue-600 shadow-sm"
                  : "text-gray-600 hover:bg-gray-100/80 hover:text-gray-900"
                  }`}
              >
                <span className="w-5 h-5 flex items-center justify-center">
                  <img
                    src={item.icon}
                    alt={item.label}
                    className="w-full h-full object-contain"
                  />
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
