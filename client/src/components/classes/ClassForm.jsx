/**
 * Class Form Component
 *
 * Creates and edits school classes.
 *
 * The form follows Nigerian educational structure:
 *
 * Educational Level
 *        ↓
 * Available Classes
 *
 * Example:
 *
 * Lower Basic
 *        ↓
 * Basic One
 * Basic Two
 * Basic Three
 *
 * This prevents invalid combinations.
 */


import {
    useState,
} from "react";


import {
    CLASS_OPTIONS,
} from "../../constants/classOptions.js";



// Displays class creation and editing form.
export default function ClassForm({

    classData,

    submitting,

    onSubmit,

    onCancel,

}) {


    const editing =
        Boolean(
            classData
        );



    const [
        level,
        setLevel,
    ] =
    useState(
        classData?.level ??
        ""
    );



    const [
        name,
        setName,
    ] =
    useState(
        classData?.name ??
        ""
    );



    const [
        error,
        setError,
    ] =
    useState("");



    const availableClasses =
        CLASS_OPTIONS.find(
            (item) =>
                item.level ===
                level
        )
        ?.classes ?? [];



    // Handles level change and resets class selection.
    function handleLevelChange(
        event
    ) {

        setLevel(
            event.target.value
        );


        setName("");

    }



    // Validates form data before sending to API.
    function handleSubmit(
        event
    ) {

        event.preventDefault();



        if(
            !level ||
            !name
        ){

            setError(
                "Select both level and class name."
            );

            return;

        }



        setError("");



        onSubmit({

            level,

            name,

        });

    }



    return (

        <form
            onSubmit={
                handleSubmit
            }
            className="
                rounded-xl
                border
                bg-white
                p-5
                shadow-sm
            "
        >


            <h3 className="text-lg font-semibold mb-5">

                {
                    editing
                    ?
                    "Edit Class"
                    :
                    "Add Class"
                }

            </h3>



            {
                error &&
                (

                    <div className="
                        mb-4
                        rounded-lg
                        bg-red-50
                        border
                        border-red-200
                        p-3
                        text-red-700
                    ">

                        {error}

                    </div>

                )
            }



            <div className="grid gap-4 md:grid-cols-2">


                <div>

                    <label
                        className="
                        block
                        mb-2
                        text-sm
                        font-medium
                        "
                    >

                        Educational Level

                    </label>


                    <select

                        value={
                            level
                        }

                        onChange={
                            handleLevelChange
                        }

                        disabled={
                            submitting
                        }

                        className="
                            w-full
                            rounded-lg
                            border
                            p-3
                        "

                    >

                        <option value="">

                            Select Level

                        </option>


                        {
                            CLASS_OPTIONS.map(
                                (
                                    item
                                ) => (

                                    <option

                                        key={
                                            item.level
                                        }

                                        value={
                                            item.level
                                        }

                                    >

                                        {
                                            item.level
                                        }

                                    </option>

                                )
                            )
                        }


                    </select>


                </div>




                <div>

                    <label
                        className="
                        block
                        mb-2
                        text-sm
                        font-medium
                        "
                    >

                        Class Name

                    </label>



                    <select

                        value={
                            name
                        }

                        onChange={
                            (event)=>
                                setName(
                                    event.target.value
                                )
                        }

                        disabled={
                            submitting ||
                            !level
                        }


                        className="
                            w-full
                            rounded-lg
                            border
                            p-3
                        "

                    >

                        <option value="">

                            Select Class

                        </option>



                        {
                            availableClasses.map(
                                (
                                    className
                                ) => (

                                    <option

                                        key={
                                            className
                                        }

                                        value={
                                            className
                                        }

                                    >

                                        {
                                            className
                                        }

                                    </option>

                                )
                            )
                        }


                    </select>


                </div>


            </div>



            <div className="
                mt-5
                flex
                justify-end
                gap-3
            ">


                <button

                    type="button"

                    onClick={
                        onCancel
                    }

                    disabled={
                        submitting
                    }

                    className="
                        rounded-lg
                        border
                        px-4
                        py-2
                    "

                >

                    Cancel

                </button>




                <button

                    disabled={
                        submitting
                    }

                    className="
                        rounded-lg
                        bg-gray-900
                        px-4
                        py-2
                        text-white
                    "

                >

                    {
                        submitting
                        ?
                        "Saving..."
                        :
                        editing
                        ?
                        "Update"
                        :
                        "Create"
                    }


                </button>


            </div>


        </form>

    );

}