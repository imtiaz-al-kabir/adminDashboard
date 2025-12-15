import { institutions } from "../constants/data";

const InstitutionTable = () => {


    const getTypeColor = (type) => {
        const colors = {
            college: "bg-green-100 text-green-700",
            school: "bg-blue-100 text-blue-700",
            university: "bg-purple-100 text-purple-700",
        };
        return colors[type] || "bg-gray-100 text-gray-700";
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm h-full">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Institution Overview</h2>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                    <thead>
                        <tr className="border-b border-gray-100">
                            <th className="text-left text-xs font-semibold text-gray-500 pb-4 pl-2">Institution</th>
                            <th className="text-left text-xs font-semibold text-gray-500 pb-4">Type</th>
                            <th className="text-center text-xs font-semibold text-gray-500 pb-4">Students</th>
                            <th className="text-center text-xs font-semibold text-gray-500 pb-4">Staff</th>
                            <th className="text-left text-xs font-semibold text-gray-500 pb-4">Revenue</th>
                            <th className="text-center text-xs font-semibold text-gray-500 pb-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {institutions.map((inst, idx) => (
                            <tr key={idx} className="group hover:bg-gray-50 transition-colors">
                                <td className="py-4 pl-2 text-sm font-medium text-gray-900">{inst.name}</td>
                                <td className="py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium capitalize ${getTypeColor(inst.type)}`}>
                                        {inst.type}
                                    </span>
                                </td>
                                <td className="py-4 text-sm text-gray-600 text-center">{inst.students}</td>
                                <td className="py-4 text-sm text-gray-600 text-center">{inst.staff}</td>
                                <td className="py-4 text-sm text-gray-900 font-medium">{inst.revenue}</td>
                                <td className="py-4 text-center">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-600 border border-green-200">
                                        {inst.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InstitutionTable;
