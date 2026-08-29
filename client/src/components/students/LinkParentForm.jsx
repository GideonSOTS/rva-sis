import {
    useEffect,
    useState,
} from "react";

import {
    getParents,
} from "../../api/parents.api.js";

export default function LinkParentForm({
    onSubmit,
    submitting,
    onCancel,
}) {
    const [parents, setParents] =
        useState([]);

    const [loadingParents, setLoadingParents] =
        useState(true);

    const [error, setError] =
        useState("");

    const [parentId, setParentId] =
        useState("");

    const [relationship, setRelationship] =
        useState("");

    const [phone, setPhone] =
        useState("");

    const [isPrimary, setIsPrimary] =
        useState(false);

    useEffect(() => {
        async function loadParents() {
            try {
                setLoadingParents(true);
                setError("");

                const result =
                    await getParents();

                setParents(
                    result.parents || []
                );
            } catch (error) {
                console.error(error);

                setError(
                    error.message ||
                    "Unable to load parents."
                );
            } finally {
                setLoadingParents(false);
            }
        }

        loadParents();
    }, []);

    function handleParentChange(
        event
    ) {
        const selectedParentId =
            event.target.value;

        setParentId(
            selectedParentId
        );

        const selectedParent =
            parents.find(
                (parent) =>
                    String(parent.id) ===
                    selectedParentId
            );

        if (
            selectedParent?.parentProfile
                ?.phone
        ) {
            setPhone(
                selectedParent
                    .parentProfile
                    .phone
            );
        }
    }

    function handleSubmit(
        event
    ) {
        event.preventDefault();

        if (!parentId) {
            setError(
                "Please select a parent."
            );

            return;
        }

        if (!relationship.trim()) {
            setError(
                "Relationship is required."
            );

            return;
        }

        setError("");

        onSubmit({
            parentId:
                Number(parentId),

            relationship:
                relationship.trim(),

            phone:
                phone.trim() || null,

            isPrimary,
        });
    }

    return (
        <form
            onSubmit={handleSubmit}
        >
            <h3>
                Link Parent / Guardian
            </h3>

            {loadingParents && (
                <p>
                    Loading parents...
                </p>
            )}

            {error && (
                <p>
                    {error}
                </p>
            )}

            {!loadingParents && (
                <>
                    <div>
                        <label
                            htmlFor="parentId"
                        >
                            Parent
                        </label>

                        <select
                            id="parentId"
                            value={parentId}
                            onChange={
                                handleParentChange
                            }
                            disabled={
                                submitting
                            }
                        >
                            <option value="">
                                Select parent
                            </option>

                            {parents.map(
                                (parent) => (
                                    <option
                                        key={
                                            parent.id
                                        }
                                        value={
                                            parent.id
                                        }
                                    >
                                        {
                                            parent.name
                                        }
                                        {" — "}
                                        {
                                            parent.email
                                        }
                                    </option>
                                )
                            )}
                        </select>
                    </div>

                    <div>
                        <label
                            htmlFor="relationship"
                        >
                            Relationship
                        </label>

                        <input
                            id="relationship"
                            type="text"
                            value={
                                relationship
                            }
                            onChange={
                                (event) =>
                                    setRelationship(
                                        event
                                            .target
                                            .value
                                    )
                            }
                            placeholder="e.g. Mother"
                            disabled={
                                submitting
                            }
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="phone"
                        >
                            Phone
                        </label>

                        <input
                            id="phone"
                            type="tel"
                            value={phone}
                            onChange={
                                (event) =>
                                    setPhone(
                                        event
                                            .target
                                            .value
                                    )
                            }
                            disabled={
                                submitting
                            }
                        />
                    </div>

                    <div>
                        <label>
                            <input
                                type="checkbox"
                                checked={
                                    isPrimary
                                }
                                onChange={
                                    (event) =>
                                        setIsPrimary(
                                            event
                                                .target
                                                .checked
                                        )
                                }
                                disabled={
                                    submitting
                                }
                            />

                            {" "}
                            Primary guardian
                        </label>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={
                                submitting
                            }
                        >
                            {submitting
                                ? "Linking..."
                                : "Link Parent"}
                        </button>

                        <button
                            type="button"
                            onClick={onCancel}
                            disabled={
                                submitting
                            }
                        >
                            Cancel
                        </button>
                    </div>
                </>
            )}
        </form>
    );
}