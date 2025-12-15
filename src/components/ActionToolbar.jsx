import { Bell, Menu, User } from "lucide-react";

const ActionToolbar = ({ sidebarOpen, setSidebarOpen }) => {
    return (
        <div className="bg-[#F1F5F9] border-b border-[#E2E8F0] px-4 lg:px-8 py-3">
            <div className="flex items-center justify-between max-w-[1600px] mx-auto w-full">
                {/* Left Section: Mobile Toggle & Search */}
                <div className="flex items-center gap-4 flex-1">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 -ml-2 hover:bg-white hover:shadow-sm rounded-lg text-gray-600 transition-all"
                    >
                        <Menu className="w-5 h-5" />
                    </button>

                    <div className="flex items-center gap-2 px-4 py-2 bg-white/50 hover:bg-white border border-transparent hover:border-blue-100 rounded-lg w-full max-w-md transition-all group focus-within:bg-white focus-within:shadow-sm focus-within:border-blue-200">
                        <span className="text-gray-400 group-focus-within:text-blue-500 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        </span>
                        <input
                            type="text"
                            placeholder="Search institutions, students, staff..."
                            className="bg-transparent border-none outline-none text-sm w-full text-gray-700 placeholder:text-gray-400"
                        />
                    </div>
                </div>

                {/* Right Section: Actions */}
                <div className="flex items-center gap-3">
                    <button className="relative p-2 hover:bg-white hover:shadow-sm rounded-lg transition-all group">
                        <Bell className="w-5 h-5 text-gray-600 group-hover:text-gray-800" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#F1F5F9] group-hover:border-white"></span>
                    </button>

                    <button className="p-2 bg-gray-200 hover:bg-white hover:shadow-sm rounded-full transition-all">
                        <User className="w-5 h-5 text-gray-600" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ActionToolbar;
