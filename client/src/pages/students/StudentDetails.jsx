import {
    useEffect,
    useState,
} from "react";

import {
    Link,
    useParams,
} from "react-router-dom";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import {
    getStudentById,
    getStudentParents,
    addStudentParent
} from "../../api/students.api.js";

import LinkParentForm from
    "../../components/students/LinkParentForm.jsx";

import {
    useAuth,
} from "../../hooks/useAuth.js";

export default function StudentDetails() {
    const { id } =
        useParams();

    const [student, setStudent] =
        useState(null);

    const [parents, setParents] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [showLinkForm, setShowLinkForm] =
        useState(false);

    const [linkingParent, setLinkingParent] =
        useState(false);

    const [linkError, setLinkError] =
        useState("");
   
   const {user} = useAuth();

    async function loadParents() {
    const parentsData =
        await getStudentParents(id);
        setParents(parentsData.parents);
}
    async function handleLinkParent(relationshipData) 
    {
    try {
        setLinkingParent(true);
        setLinkError("");

        await addStudentParent(
            id,
            relationshipData
        );

        await loadParents();

        setShowLinkForm(false);
    } catch (error) {
        console.error(error);

        setLinkError(
            error.message ||
            "Unable to link parent."
        );
    } finally {
        setLinkingParent(false);
    }
}
    useEffect(() => {
        async function loadStudentDetails() {
            try {
                setLoading(true);
                setError("");

                const [
                    studentData,
                    parentsData,
                ] = await Promise.all([
                    getStudentById(id),
                    getStudentParents(id),
                ]);

                setStudent(
                    studentData.student
                );

                setParents(
                    parentsData.parents
                );
            } catch (error) {
                console.error(error);

                setError(
                    error.message ||
                    "Unable to load student details."
                );
            } finally {
                setLoading(false);
            }
        }

        loadStudentDetails();
    }, [id]);

    return (
        <AppLayout>
            <section>
                <Link
                    to="/students"
                >
                    ← Back to Students
                </Link>

                <h2>
                    Student Details
                </h2>

                {loading && (
                    <p>
                        Loading student details...
                    </p>
                )}

                {error && (
                    <p>
                        {error}
                    </p>
                )}

                {!loading &&
                    !error &&
                    student && (
                        <>
                            <section>
                                <h3>
                                    Student Information
                                </h3>

                                <p>
                                    <strong>
                                        Admission Number:
                                    </strong>
                                    {" "}
                                    {
                                        student.admissionNo
                                    }
                                </p>

                                <p>
                                    <strong>
                                        Name:
                                    </strong>
                                    {" "}
                                    {
                                        student.firstName
                                    }
                                    {" "}
                                    {
                                        student.middleName
                                    }
                                    {" "}
                                    {
                                        student.lastName
                                    }
                                </p>

                                <p>
                                    <strong>
                                        Gender:
                                    </strong>
                                    {" "}
                                    {
                                        student.gender
                                    }
                                </p>

                                <p>
                                    <strong>
                                        Status:
                                    </strong>
                                    {" "}
                                    {
                                        student.status
                                    }
                                </p>

                                {student.dateOfBirth && (
                                    <p>
                                        <strong>
                                            Date of Birth:
                                        </strong>
                                        {" "}
                                        {
                                            new Date(
                                                student.dateOfBirth
                                            ).toLocaleDateString()
                                        }
                                    </p>
                                )}

                                {student.address && (
                                    <p>
                                        <strong>
                                            Address:
                                        </strong>
                                        {" "}
                                        {
                                            student.address
                                        }
                                    </p>
                                )}
                            </section>

                            <section>
                                <h3>
                                    Parents / Guardians
                                </h3>

                                {parents.length === 0 && (
                                    <p>
                                        No parents or guardians
                                        are linked to this
                                        student.
                                    </p>
                                )}

                                {parents.length > 0 && (
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>
                                                    Name
                                                </th>

                                                <th>
                                                    Email
                                                </th>

                                                <th>
                                                    Relationship
                                                </th>

                                                <th>
                                                    Phone
                                                </th>

                                                <th>
                                                    Primary
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {parents.map(
                                                (relationship) => (
                                                    <tr
                                                        key={
                                                            relationship.id
                                                        }
                                                    >
                                                        <td>
                                                            {
                                                                relationship
                                                                    .parent
                                                                    ?.name
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                relationship
                                                                    .parent
                                                                    ?.email
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                relationship.relationship
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                relationship.phone ||
                                                                "—"
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                relationship.isPrimary
                                                                    ? "Yes"
                                                                    : "No"
                                                            }
                                                        </td>
                                                    </tr>
                                                )
                                            )}
                                        </tbody>
                                    </table>
                                )}
                            </section>
                        </>
                    )}
                    {user?.role === "ADMIN" && (
    <div>
        <button
            type="button"
            onClick={() =>
                setShowLinkForm(true)
            }
        >
            Link Parent / Guardian
        </button>
    </div>
)}

{linkError && (
    <p>
        {linkError}
    </p>
)}

{showLinkForm && (
    <LinkParentForm
        onSubmit={
            handleLinkParent
        }
        submitting={
            linkingParent
        }
        onCancel={() => {
            setShowLinkForm(false);
            setLinkError("");
        }}
    />
)}
{user?.role === "ADMIN" &&
    showLinkForm && (
        <LinkParentForm
            onSubmit={
                handleLinkParent
            }
            submitting={
                linkingParent
            }
            onCancel={() => {
                setShowLinkForm(false);
                setLinkError("");
            }}
        />
    )}
            </section>
        </AppLayout>
    );
}




