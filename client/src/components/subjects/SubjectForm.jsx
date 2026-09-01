/**
 * Subject Form Component
 *
 * Creates and edits subjects.
 *
 * Subjects are master records.
 *
 * They are later attached to classes through ClassSubject.
 *
 * Example:
 *
 * Subject:
 * Mathematics
 *
 * ClassSubject:
 * Basic One → Mathematics
 */


import {
    useState,
} from "react";



// Displays subject creation and editing form.
export default function SubjectForm({

    subject,

    submitting,

    onSubmit,

    onCancel,

}) {


    const editing =
        Boolean(subject);



    const [
        name,
        setName,
    ] = useState(
        subject?.name ?? ""
    );



    const [
        code,
        setCode,
    ] = useState(
        subject?.code ?? ""
    );



    const [
        error,
        setError,
    ] = useState("");





    // Validates and submits subject data.
    function handleSubmit(
        event
    ) {

        event.preventDefault();



        if(
            !name.trim() ||
            !code.trim()
        ){

            setError(
                "Subject name and code are required."
            );

            return;

        }



        setError("");



        onSubmit({

            name:
                name.trim(),

            code:
                code.trim()
                    .toUpperCase(),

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


            <h3 className="
                mb-5
                text-lg
                font-semibold
            ">

                {
                    editing
                    ?
                    "Edit Subject"
                    :
                    "Add Subject"
                }

            </h3>





            {
                error &&

                (

                    <div className="
                        mb-4
                        rounded-lg
                        border
                        border-red-200
                        bg-red-50
                        p-3
                        text-red-700
                    ">

                        {
                            error
                        }

                    </div>

                )

            }





            <div className="
                grid
                gap-4
                md:grid-cols-2
            ">


                <div>

                    <label className="
                        mb-2
                        block
                        text-sm
                        font-medium
                    ">

                        Subject Name

                    </label>


                    <input

                        value={
                            name
                        }

                        onChange={
                            (event) =>
                                setName(
                                    event.target.value
                                )
                        }


                        placeholder="Example: Mathematics"

                        className="
                            w-full
                            rounded-lg
                            border
                            p-3
                        "

                    />


                </div>





                <div>

                    <label className="
                        mb-2
                        block
                        text-sm
                        font-medium
                    ">

                        Subject Code

                    </label>


                    <input

                        value={
                            code
                        }

                        onChange={
                            (event) =>
                                setCode(
                                    event.target.value
                                )
                        }


                        placeholder="Example: MTH"

                        className="
                            w-full
                            rounded-lg
                            border
                            p-3
                        "

                    />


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
