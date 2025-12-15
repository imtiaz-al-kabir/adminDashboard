import { ChevronLeft, ChevronRight } from "lucide-react";

const CalendarWidget = () => {
   
    const calendar = [
        [null, 1, 2, 3, 4, 5, 6],
        [7, 8, 9, 10, 11, 12, 13],
        [14, 15, 16, 17, 18, 19, 20],
        [21, 22, 23, 24, 25, 26, 27],
        [28, 29, 30, 31, null, null, null],
    ];

    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm h-[334px]">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-gray-900 font-semibold">December 2025</h3>
                <div className="flex gap-1">
                    <button className="p-1 hover:bg-gray-100 rounded-md text-gray-400 hover:text-gray-600">
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded-md text-gray-400 hover:text-gray-600">
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-7 gap-y-4 gap-x-1 text-center">
                {["M", "T", "W", "T", "F", "S", "S"].map((day) => (
                    <div key={day} className="text-xs font-medium text-gray-400 uppercase">
                        {day}
                    </div>
                ))}

                {calendar.flat().map((day, idx) => {
                    const isSelected = day === 6; 
                    if (!day) return <div key={idx} />;

                    return (
                        <div
                            key={idx}
                            className={`
                h-8 w-8 mx-auto flex items-center justify-center text-sm rounded-full transition-colors cursor-pointer
                ${isSelected
                                    ? "bg-blue-500 text-white shadow-md shadow-blue-200"
                                    : "text-gray-700 hover:bg-gray-100"}
              `}
                        >
                            {day}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CalendarWidget;
