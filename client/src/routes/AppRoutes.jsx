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

import StudentDetails from
    "../pages/students/StudentDetails.jsx";

import Students from
    "../pages/students/Students.jsx";

import Parents from
    "../pages/parents/Parents.jsx";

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

import ProtectedRoute from
    "./ProtectedRoute.jsx";

import Scores from
    "../pages/scores/Scores.jsx";

import Results from
    "../pages/results/Results.jsx";

import ResultDetails from
    "../pages/results/ResultDetails.jsx";




export default function AppRoutes() {
    return (
        <Routes>
            <Route
                path="/login"
                element={<Login />}
            />

<Route
    path="/signup"
    element={
        <ParentSignUp />
    }
/>


            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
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
                    <ProtectedRoute>
                        <Terms />
                    </ProtectedRoute>
                }
            />

            <Route
    path="/classes"
    element={
        <ProtectedRoute
            roles={[
                "ADMIN"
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
                "ADMIN"
            ]}
        >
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

            <Route
                path="/attendance"
                element={
                    <ProtectedRoute>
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
                "TEACHER"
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
                path="/"
                element={
                    <Navigate
                        to="/dashboard"
                        replace
                    />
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

