/**
 * Application Sidebar
 *
 * Provides role-aware navigation for RVA SIS.
 *
 * Admin and Teacher users receive school-operation navigation.
 * Parent users receive only Parent Portal navigation.
 */

import {
    NavLink,
} from "react-router-dom";

import {
    useAuth,
} from "../../hooks/useAuth.js";


// Returns the visual style for a navigation item.
function getNavClass({
    isActive,
}) {
    return [
        "flex items-center rounded-lg px-3 py-2.5 text-sm transition",
        isActive
            ? "bg-slate-800 font-medium text-white"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
    ].join(" ");
}


// Returns navigation groups for the current role.
function getNavigationGroups(
    role
) {
    if (
        role ===
        "PARENT"
    ) {
        return [
            {
                label:
                    "Parent Portal",

                items: [
                    {
                        label:
                            "My Profile & Children",

                        to:
                            "/parent-portal",
                    },
                ],
            },
        ];
    }


    const groups = [
        {
            label:
                "Home",

            items: [
                {
                    label:
                        "Dashboard",

                    to:
                        "/dashboard",

                    roles: [
                        "ADMIN",
                        "TEACHER",
                    ],
                },
            ],
        },

        {
            label:
                "Daily Work",

            items: [
                {
                    label:
                        "Students",

                    to:
                        "/students",

                    roles: [
                        "ADMIN",
                        "TEACHER",
                    ],
                },

                {
                    label:
                        "Enroll Students",

                    to:
                        "/enrollments",

                    roles: [
                        "ADMIN",
                    ],
                },

                {
                    label:
                        "Attendance",

                    to:
                        "/attendance",

                    roles: [
                        "ADMIN",
                        "TEACHER",
                    ],
                },

                {
                    label:
                        "Assessments",

                    to:
                        "/assessments",

                    roles: [
                        "ADMIN",
                        "TEACHER",
                    ],
                },

                {
                    label:
                        "Enter Scores",

                    to:
                        "/scores",

                    roles: [
                        "ADMIN",
                        "TEACHER",
                    ],
                },

                {
                    label:
                        "Results",

                    to:
                        "/results",

                    roles: [
                        "ADMIN",
                        "TEACHER",
                    ],
                },
            ],
        },

        {
            label:
                "School Setup",

            items: [
                {
                    label:
                        "Academic Year",

                    to:
                        "/academic-years",

                    roles: [
                        "ADMIN",
                    ],
                },

                {
                    label:
                        "Terms",

                    to:
                        "/terms",

                    roles: [
                        "ADMIN",
                    ],
                },

                {
                    label:
                        "Classes",

                    to:
                        "/classes",

                    roles: [
                        "ADMIN",
                    ],
                },

                {
                    label:
                        "Subjects",

                    to:
                        "/subjects",

                    roles: [
                        "ADMIN",
                    ],
                },

                {
                    label:
                        "Teacher Assignments",

                    to:
                        "/teacher-assignments",

                    roles: [
                        "ADMIN",
                    ],
                },

                {
                    label:
                        "Class Subjects",

                    to:
                        "/class-subjects",

                    roles: [
                        "ADMIN",
                    ],
                },

                {
                    label:
                        "School Calendar",

                    to:
                        "/school-calendar",

                    roles: [
                        "ADMIN",
                    ],
                },

                {
                    label:
                        "Parents",

                    to:
                        "/parents",

                    roles: [
                        "ADMIN",
                    ],
                },

                {
                    label:
                        "System Users",

                    to:
                        "/users",

                    roles: [
                        "ADMIN",
                    ],
                },
            ],
        },
    ];


    return groups
        .map(
            (
                group
            ) => ({
                ...group,

                items:
                    group.items.filter(
                        (
                            item
                        ) =>
                            item.roles.includes(
                                role
                            )
                    ),
            })
        )
        .filter(
            (
                group
            ) =>
                group.items.length >
                0
        );
}


// Displays navigation available to the authenticated role.
export default function Sidebar() {
    const {
        user,
    } = useAuth();

    const navigationGroups =
        getNavigationGroups(
            user?.role
        );


    return (
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-200 bg-white lg:flex lg:flex-col">

            <div className="border-b border-slate-100 px-5 py-5">

                <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-sm font-bold text-white">
                        RVA
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold text-slate-900">
                            Royal Vision Academy
                        </h2>

                        <p className="mt-0.5 text-xs text-slate-500">
                            School Information System
                        </p>
                    </div>

                </div>

            </div>


            <nav className="flex-1 overflow-y-auto px-3 py-4">

                <div className="space-y-6">

                    {navigationGroups.map(
                        (
                            group
                        ) => (
                            <section
                                key={
                                    group.label
                                }
                            >

                                <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                    {group.label}
                                </p>


                                <div className="space-y-1">

                                    {group.items.map(
                                        (
                                            item
                                        ) => (
                                            <NavLink
                                                key={
                                                    item.to
                                                }
                                                to={
                                                    item.to
                                                }
                                                className={
                                                    getNavClass
                                                }
                                            >
                                                {item.label}
                                            </NavLink>
                                        )
                                    )}

                                </div>

                            </section>
                        )
                    )}

                </div>

            </nav>


            <div className="border-t border-slate-100 px-5 py-4">

                <p className="text-xs text-slate-400">
                    RVA SIS
                </p>

                <p className="mt-1 text-xs font-medium text-slate-600">
                    {user?.role}
                </p>

            </div>

        </aside>
    );
}
