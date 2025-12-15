import { MoreHorizontal } from "lucide-react";
import piChart from "../assets/pi.png";

const EarningsChart = () => {
    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm h-full flex flex-col">
            <div className="flex items-center justify-between mb-6 relative">
                <h3 className="text-gray-900 font-bold text-lg">Earnings</h3>

                <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#4880FF]"></span>
                        <span className="text-sm text-gray-600 font-medium">Income</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0]"></span>
                        <span className="text-sm text-gray-600 font-medium">Expense</span>
                    </div>
                </div>

                <button className="p-1 hover:bg-gray-100 rounded text-gray-400">
                    <MoreHorizontal className="w-5 h-5" />
                </button>
            </div>
            <div className="flex-1 flex items-center justify-center min-h-[300px] w-full relative">
                {/* Visual placeholder */}
                <img
                    src={piChart}
                    alt="Earnings Chart"
                    className="w-full h-full object-contain max-h-[400px]"
                />
            </div>

            {/* X-Axis Labels */}
            <div className="flex justify-between items-center px-4 mt-2 border-t border-gray-50 pt-3">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month) => (
                    <span key={month} className="text-xs font-medium text-gray-500 lg:text-sm">
                        {month}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default EarningsChart;
