import { MoreHorizontal } from "lucide-react";
import studentChart from "../assets/PieChart.png";

const StudentChart = () => {
    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm h-full flex flex-col">
            <div className="flex items-center justify-between mb-1">
                <h2 className="text-lg font-bold text-gray-900">Student Pi Chart</h2>
                <button className="p-1 hover:bg-gray-100 rounded text-gray-400">
                    <MoreHorizontal className="w-5 h-5" />
                </button>
            </div>
            <p className="text-xs text-gray-500 mb-6">December 2025</p>

            <div className="flex-1 flex items-center justify-center">
                {/* Using visual placeholder as requested. */}
                <img
                    src={studentChart}
                    alt="Student Distribution Chart"
                    className="w-full max-w-[300px] object-contain"
                />
            </div>
        </div>
    );
};

export default StudentChart;
