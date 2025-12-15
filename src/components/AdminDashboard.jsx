import { useState } from "react";
import ActionToolbar from "./ActionToolbar";
import CalendarWidget from "./CalendarWidget";
import EarningsChart from "./EarningsChart";
import InstitutionTable from "./InstitutionTable";
import Sidebar from "./Sidebar";
import StatsCard from "./StatsCard";
import StudentChart from "./StudentChart";
import TopNavbar from "./TopNavbar";
import logo from "../assets/Logo.png";
import { stats } from "../constants/data";

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);




  return (
    <div className="flex flex-col h-screen bg-[#F1F5F9] font-sans">
      {/* 1. Global Top Navigation (Logo + Home/Links) */}
      <TopNavbar logo={logo} />

      {/* 2. Main Layout split into Sidebar & Content */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar */}
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        {/* Content Area (Right) */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* 3. Secondary Toolbar (Hamburger + Search + Profile) */}
          <ActionToolbar
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
          />

          {/* 4. Dashboard Scrollable Content */}
          <main className="flex-1 overflow-y-auto px-4 lg:px-8 py-6">
            <div className="max-w-[1600px] mx-auto space-y-6 lg:space-y-8">
              {/* Dashboard Title & Welcome */}
              <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold text-gray-900">
                  Dashboard Overview
                </h1>
                <p className="text-gray-500 text-sm">
                  Welcome to your educational institutions management dashboard
                </p>
              </div>

              {/* Stats Overview Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {stats.map((stat, idx) => (
                  <StatsCard key={idx} {...stat} />
                ))}
              </div>

              {/* Charts & Calendar Grid */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                  <EarningsChart />
                </div>
                <div className="h-full">
                  <CalendarWidget />
                </div>
              </div>

              {/* Bottom Row Grid */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                  <InstitutionTable />
                </div>
                <div className="h-full">
                  <StudentChart />
                </div>
              </div>

              <div className="h-10"></div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
