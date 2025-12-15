import { TrendingDown, TrendingUp } from "lucide-react";

const StatsCard = ({ label, value, change, trend, icon }) => {
  const isPositive = trend === "up";

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 h-full flex flex-col justify-between">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-gray-600 text-sm font-semibold">{label}</h3>
        <div className=" flex items-center justify-center">
          <img
            src={icon}
            alt={label}
            className="w-full size-4 h-full object-contain opacity-80"
          />
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-3xl font-bold text-gray-900">{value}</p>

        <div
          className={`flex items-center gap-1.5 text-xs font-medium ${
            isPositive ? "text-green-500" : "text-red-500"
          }`}
        >
          {isPositive ? (
            <TrendingUp className="w-3.5 h-3.5" />
          ) : (
            <TrendingDown className="w-3.5 h-3.5" />
          )}
          <span>{change}</span>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
