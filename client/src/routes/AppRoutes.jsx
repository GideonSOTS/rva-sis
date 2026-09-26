/**
 * Application Routes
 *
 * Defines all public and protected routes for RVA SIS.
 */

import {
    Navigate,
    Route,
    Routes,
} from "react-router-dom";

import Home from
    "../pages/Home.jsx";

import Login from
    "../pages/auth/Login.jsx";

import ParentSignUp from
    "../pages/auth/ParentSignUp.jsx";

import Dashboard from
    "../pages/dashboard/Dashboard.jsx";

import Students from
    "../pages/students/Students.jsx";

import StudentDetails from
    "../pages/students/StudentDetails.jsx";

import Parents from
    "../pages/parents/Parents.jsx";

import ParentPortal from
    "../pages/parents/ParentPortal.jsx";

import AcademicYears from
    "../pages/academicYears/AcademicYears.jsx";

import Terms from
    "../pages/terms/Terms.jsx";

import Classes from
    "../pages/classes/Classes.jsx";

import Subjects from
    "../pages/subjects/Subjects.jsx";

import ClassSubjects from
    "../pages/class-subjects/ClassSubjects.jsx";

import Enrollments from
    "../pages/enrollments/Enrollments.jsx";

import Attendance from
    "../pages/attendance/Attendance.jsx";

import Assessments from
    "../pages/assessments/Assessments.jsx";

import Scores from
    "../pages/scores/Scores.jsx";

import Results from
    "../pages/results/Results.jsx";

import ResultDetails from
    "../pages/results/ResultDetails.jsx";

import Users from
    "../pages/users/Users.jsx";

import TeacherAssignments from
    "../pages/teacher-assignments/TeacherAssignments.jsx";

import SchoolCalendar from
    "../pages/school-calendar/SchoolCalendar.jsx";

import ProtectedRoute from
    "./ProtectedRoute.jsx";


export default function AppRoutes() {
    return (
        <Routes>

            {/* Public Homepage */}
            <Route
                path="/"
                element={
                    <Home />
                }
            />


            {/* Public Authentication */}
            <Route
                path="/login"
                element={
                    <Login />
                }
            />

            <Route
                path="/signup"
                element={
                    <ParentSignUp />
                }
            />


            {/* Admin / Teacher Dashboard */}
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                            "TEACHER",
                        ]}
                    >
                        <Dashboard />
                    </ProtectedRoute>
                }
            />


            {/* Parent Portal */}
            <Route
                path="/parent-portal"
                element={
                    <ProtectedRoute
                        roles={[
                            "PARENT",
                        ]}
                    >
                        <ParentPortal />
                    </ProtectedRoute>
                }
            />


            {/* Students */}
            <Route
                path="/students"
                element={
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                            "TEACHER",
                        ]}
                    >
                        <Students />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/students/:id"
                element={
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                            "TEACHER",
                        ]}
                    >
                        <StudentDetails />
                    </ProtectedRoute>
                }
            />


            {/* Parent Administration */}
            <Route
                path="/parents"
                element={
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                        ]}
                    >
                        <Parents />
                    </ProtectedRoute>
                }
            />


            {/* School Setup */}
            <Route
                path="/academic-years"
                element={
                    <ProtectedRoute roles={["ADMIN"]}>
                        <AcademicYears />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/terms"
                element={
                    <ProtectedRoute roles={["ADMIN"]}>
                        <Terms />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/classes"
                element={
                    <ProtectedRoute roles={["ADMIN"]}>
                        <Classes />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/subjects"
                element={
                    <ProtectedRoute roles={["ADMIN"]}>
                        <Subjects />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/class-subjects"
                element={
                    <ProtectedRoute roles={["ADMIN"]}>
                        <ClassSubjects />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/teacher-assignments"
                element={
                    <ProtectedRoute roles={["ADMIN"]}>
                        <TeacherAssignments />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/school-calendar"
                element={
                    <ProtectedRoute roles={["ADMIN"]}>
                        <SchoolCalendar />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/users"
                element={
                    <ProtectedRoute roles={["ADMIN"]}>
                        <Users />
                    </ProtectedRoute>
                }
            />


            {/* Enrollment */}
            <Route
                path="/enrollments"
                element={
                    <ProtectedRoute roles={["ADMIN"]}>
                        <Enrollments />
                    </ProtectedRoute>
                }
            />


            {/* Daily Academic Work */}
            <Route
                path="/attendance"
                element={
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                            "TEACHER",
                        ]}
                    >
                        <Attendance />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/assessments"
                element={
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                            "TEACHER",
                        ]}
                    >
                        <Assessments />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/scores"
                element={
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                            "TEACHER",
                        ]}
                    >
                        <Scores />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/results"
                element={
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                            "TEACHER",
                        ]}
                    >
                        <Results />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/results/:id"
                element={
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                            "TEACHER",
                        ]}
                    >
                        <ResultDetails />
                    </ProtectedRoute>
                }
            />


            {/* Unknown public URL */}
            <Route
                path="*"
                element={
                    <Navigate
                        to="/"
                        replace
                    />
                }
            />

        </Routes>
    );
}