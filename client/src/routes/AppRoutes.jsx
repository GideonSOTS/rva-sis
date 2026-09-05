/**
 * Application Routes
 *
 * Defines all public and protected routes for RVA SIS.
 *
 * Administrative and teaching users use the main Dashboard.
 * Parent users use the dedicated Parent Portal.
 */

import {
    Navigate,
    Route,
    Routes,
} from "react-router-dom";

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

import ProtectedRoute from
    "./ProtectedRoute.jsx";

import Users from
    "../pages/users/Users.jsx";

import TeacherAssignments from
    "../pages/teacher-assignments/TeacherAssignments.jsx";

// Defines the complete RVA SIS route structure.
export default function AppRoutes() {
    return (
        <Routes>

            {/* Public authentication */}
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


            {/* Parents Administration */}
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
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                        ]}
                    >
                        <AcademicYears />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/terms"
                element={
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                        ]}
                    >
                        <Terms />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/classes"
                element={
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                        ]}
                    >
                        <Classes />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/subjects"
                element={
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                        ]}
                    >
                        <Subjects />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/class-subjects"
                element={
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                        ]}
                    >
                        <ClassSubjects />
                    </ProtectedRoute>
                }
            />


            {/* Enrollment */}
            <Route
                path="/enrollments"
                element={
                    <ProtectedRoute
                        roles={[
                            "ADMIN",
                        ]}
                    >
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


            {/* Application entry */}
            <Route
                path="/"
                element={
                    <Navigate
                        to="/dashboard"
                        replace
                    />
                }
            />

            <Route
    path="/users"
    element={
        <ProtectedRoute
            roles={[
                "ADMIN",
            ]}
        >
            <Users />
        </ProtectedRoute>
    }
/>

 <Route
    path="/teacher-assignments"
    element={
        <ProtectedRoute
            roles={[
                "ADMIN",
            ]}
        >
            <TeacherAssignments />
        </ProtectedRoute>
    }
/>

            {/* Unknown routes */}
            <Route
                path="*"
                element={
                    <Navigate
                        to="/dashboard"
                        replace
                    />
                }
            />

        </Routes>

        
    );
}
