export const navigationItems = [
    {
        label: "Dashboard",
        to: "/dashboard",
        roles: ["ADMIN", "TEACHER", "PARENT"],
    },
    {
        label: "Students",
        to: "/students",
        roles: ["ADMIN", "TEACHER"],
    },
    {
        label: "Parents",
        to: "/parents",
        roles: ["ADMIN", "TEACHER"],
    },
    {
    label:
        "Academic Years",

    to:
        "/academic-years",

    roles: [
        "ADMIN",
    ],
},

    {
        label: "Terms",
        to: "/terms",
        roles: ["ADMIN", "TEACHER"],
    },
    {
        label: "Classes",
        to: "/classes",
        roles: ["ADMIN", "TEACHER"],
    },
    {
        label: "Subjects",
        to: "/subjects",
        roles: ["ADMIN", "TEACHER"],
    },
    {
        label: "Enrollments",
        to: "/enrollments",
        roles: ["ADMIN", "TEACHER"],
    },
    {
        label: "Attendance",
        to: "/attendance",
        roles: ["ADMIN", "TEACHER"],
    },
    {
        label: "Assessments",
        to: "/assessments",
        roles: ["ADMIN", "TEACHER"],
    },

    {
    label: "Score Entry",
    to: "/scores",
    roles: [
        "ADMIN",
        "TEACHER",
    ],
    },

    {
    label: "Results",
    to: "/results",
    roles: [
        "ADMIN",
        "TEACHER",
    ],
},

];
