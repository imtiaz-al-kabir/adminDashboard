import dashLogo from "../assets/logo/dashboard.png";
import fees from "../assets/logo/fees.png";
import staff from "../assets/logo/staff.png";
import student from "../assets/logo/student.png";
import analytics from "../assets/logo/analytics.png";
import facility from "../assets/logo/facility.png";
import homeLogo from "../assets/logo/home.png";
import report from "../assets/logo/report.png";
import settings from "../assets/logo/settings.png";
import teacher from "../assets/logo/teacher.png";

export const menuItems = [
    { icon: homeLogo, label: "Overview", active: true },
    { icon: dashLogo, label: "Institutions" },
    { icon: teacher, label: "Teacher" },
    { icon: student, label: "Student" },
    { icon: staff, label: "Staff" },
    { icon: facility, label: "Facilities" },
    { icon: report, label: "Reports" },
    { icon: analytics, label: "Analytics" },
    { icon: settings, label: "Settings" },
    { icon: fees, label: "Fees management" },
];

export const stats = [
    {
        label: "Total Institutions",
        value: "5",
        change: "+2 this month",
        trend: "up",
        icon: dashLogo,
    },
    {
        label: "Total Students",
        value: "8",
        change: "+12% from last month",
        trend: "up",
        icon: student,
    },
    {
        label: "Total Staff",
        value: "6",
        change: "+3 new hires",
        trend: "up",
        icon: staff,
    },
    {
        label: "Total Revenue",
        value: "৳6.5Cr",
        change: "+8.2% from last year",
        trend: "up",
        icon: fees,
    },
];

export const institutions = [
    {
        name: "Viqarunnisa school and College",
        type: "college",
        students: 2,
        staff: 1,
        revenue: "৳1,600,000",
        status: "Active",
    },
    {
        name: "Police Line High School",
        type: "school",
        students: 1,
        staff: 1,
        revenue: "৳300,000",
        status: "Active",
    },
    {
        name: "Pilot High School",
        type: "school",
        students: 2,
        staff: 2,
        revenue: "৳1,000,000",
        status: "Active",
    },
    {
        name: "University of Dhaka",
        type: "university",
        students: 2,
        staff: 1,
        revenue: "৳9,000,000",
        status: "Active",
    },
    {
        name: "Tech Land Institute",
        type: "college",
        students: 1,
        staff: 1,
        revenue: "৳600,000",
        status: "Active",
    },
];
