import {
    useEffect,
    useState,
} from "react";

import {
    Link,
} from "react-router-dom";


import AppLayout from
    "../../components/layout/AppLayout.jsx";

import {
    getStudents,
} from "../../api/students.api.js";

export default function Students() {
    const [students, setStudents] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [search, setSearch] =
        useState("");

    const [page, setPage] =
        useState(1);

    const [pagination, setPagination] =
        useState({
            page: 1,
            limit: 10,
            total: 0,
            totalPages: 1,
        });

    useEffect(() => {
        async function loadStudents() {
            try {
                setLoading(true);
                setError("");

                const result =
                    await getStudents({
                        page,
                        limit: pagination.limit,
                        search,
                    });

                setStudents(
                    result.students
                );

                setPagination(
                    result.pagination
                );
            } catch (error) {
                console.error(error);

                setError(
                    error.message ||
                    "Unable to load students."
                );
            } finally {
                setLoading(false);
            }
        }

        loadStudents();
    }, [
        page,
        search,
        pagination.limit,
    ]);

    function handleSearchChange(
        event
    ) {
        setSearch(
            event.target.value
        );

        setPage(1);
    }

    function goToPreviousPage() {
        setPage(
            (currentPage) =>
                Math.max(
                    1,
                    currentPage - 1
                )
        );
    }

    function goToNextPage() {
        setPage(
            (currentPage) =>
                Math.min(
                    pagination.totalPages,
                    currentPage + 1
                )
        );
    }

    return (
        <AppLayout>
            <section>
                <h2>
                    Students
                </h2>

                <div>
                    <input
                        type="search"
                        placeholder="Search students..."
                        value={search}
                        onChange={
                            handleSearchChange
                        }
                    />
                </div>

                {loading && (
                    <p>
                        Loading students...
                    </p>
                )}

                {error && (
                    <p>
                        {error}
                    </p>
                )}

                {!loading &&
                    !error &&
                    students.length === 0 && (
                        <p>
                            No students found.
                        </p>
                    )}

                {!loading &&
                    !error &&
                    students.length > 0 && (
                        <table>
                            <thead>
                                <tr>
                                    <th>
                                        Admission No.
                                    </th>

                                    <th>
                                        Name
                                    </th>

                                    <th>
                                        Gender
                                    </th>

                                    <th>
                                        Status
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {students.map(
                                    (student) => (
                                        <tr
                                            key={
                                                student.id
                                            }
                                        >
                                            <td>
                                                {
                                                    student.admissionNo
                                                }
                                            </td>

                                            <td>
                                                <Link
                                                    to={`/students/${student.id}`}
                                                >
                                                    {student.firstName}
                                                    {" "}
                                                    {student.middleName}
                                                    {" "}
                                                    {student.lastName}
                                                </Link>
                                            </td>


                                            <td>
                                                {
                                                    student.gender
                                                }
                                            </td>

                                            <td>
                                                {
                                                    student.status
                                                }
                                            </td>
                                        </tr>
                                    )
                                )}
                            </tbody>
                        </table>
                    )}

                {!loading &&
                    !error &&
                    pagination.totalPages >
                        1 && (
                        <div>
                            <button
                                type="button"
                                onClick={
                                    goToPreviousPage
                                }
                                disabled={
                                    page === 1
                                }
                            >
                                Previous
                            </button>

                            <span>
                                Page {pagination.page}
                                {" "}of{" "}
                                {
                                    pagination.totalPages
                                }
                            </span>

                            <button
                                type="button"
                                onClick={
                                    goToNextPage
                                }
                                disabled={
                                    page ===
                                    pagination.totalPages
                                }
                            >
                                Next
                            </button>
                        </div>
                    )}
            </section>
        </AppLayout>
    );
}
