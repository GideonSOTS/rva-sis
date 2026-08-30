/**
 * Score Save Bar Component
 *
 * This component keeps the main score actions visible while the teacher
 * works through a long class list.
 *
 * It shows:
 * - number of unsaved changes
 * - Reset Changes
 * - Save Scores
 */


// Displays persistent save and reset controls for the score sheet.
export default function ScoreSaveBar({
    unsavedCount,
    saving,
    onReset,
    onSave,
}) {
    return (
        <div className="sticky bottom-0 z-20 border-t border-gray-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="font-medium text-gray-900">
                        {unsavedCount ===
                        0
                            ? "All changes saved"
                            : `${unsavedCount} unsaved ${
                                  unsavedCount ===
                                  1
                                      ? "change"
                                      : "changes"
                              }`}
                    </p>

                    <p className="text-sm text-gray-500">
                        Review your entries before saving.
                    </p>
                </div>

                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={
                            onReset
                        }
                        disabled={
                            saving ||
                            unsavedCount ===
                                0
                        }
                        className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 font-medium text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Reset Changes
                    </button>

                    <button
                        type="button"
                        onClick={
                            onSave
                        }
                        disabled={
                            saving ||
                            unsavedCount ===
                                0
                        }
                        className="rounded-lg bg-gray-900 px-5 py-2.5 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {
                            saving
                                ? "Saving..."
                                : "Save Scores"
                        }
                    </button>
                </div>
            </div>
        </div>
    );
}
