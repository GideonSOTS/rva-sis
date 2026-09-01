/**
 * Subject Table Component
 *
 * Displays all subjects and administrative actions.
 *
 * Subjects are never deleted.
 * They are archived to preserve academic history.
 */


export default function SubjectTable({

    subjects,

    busyId,

    onEdit,

    onChangeStatus,

}) {



    if(
        subjects.length === 0
    ){

        return (

            <div className="
                rounded-xl
                border
                bg-white
                p-10
                text-center
            ">

                <h3 className="font-semibold">

                    No Subjects Found

                </h3>


                <p className="
                    mt-2
                    text-sm
                    text-gray-500
                ">

                    Create your first subject.

                </p>


            </div>

        );

    }





    return (

        <section className="
            overflow-hidden
            rounded-xl
            border
            bg-white
        ">


            <div className="overflow-x-auto">


                <table className="min-w-full">


                    <thead className="bg-gray-50">

                        <tr>

                            <th className="px-4 py-3 text-left text-xs">
                                Subject
                            </th>


                            <th className="px-4 py-3 text-left text-xs">
                                Code
                            </th>


                            <th className="px-4 py-3 text-left text-xs">
                                Status
                            </th>


                            <th className="px-4 py-3 text-right text-xs">
                                Actions
                            </th>

                        </tr>

                    </thead>





                    <tbody className="divide-y">


                        {
                            subjects.map(
                                (
                                    subject
                                ) => (

                                    <tr
                                        key={
                                            subject.id
                                        }
                                    >


                                        <td className="px-4 py-4 font-medium">

                                            {
                                                subject.name
                                            }

                                        </td>



                                        <td className="px-4 py-4">

                                            {
                                                subject.code
                                            }

                                        </td>




                                        <td className="px-4 py-4">


                                            <span

                                                className={

                                                    subject.status === "ACTIVE"

                                                    ?

                                                    "rounded-full bg-green-100 px-3 py-1 text-xs text-green-700"

                                                    :

                                                    "rounded-full bg-gray-100 px-3 py-1 text-xs"

                                                }

                                            >

                                                {
                                                    subject.status
                                                }

                                            </span>


                                        </td>




                                        <td className="px-4 py-4">


                                            <div className="flex justify-end gap-2">


                                                <button

                                                    onClick={() =>
                                                        onEdit(
                                                            subject
                                                        )
                                                    }

                                                    className="
                                                        rounded-lg
                                                        border
                                                        px-3
                                                        py-2
                                                        text-sm
                                                    "

                                                >

                                                    Edit

                                                </button>




                                                <button

                                                    disabled={
                                                        busyId === subject.id
                                                    }

                                                    onClick={() =>
                                                        onChangeStatus(

                                                            subject,

                                                            subject.status === "ACTIVE"

                                                            ?

                                                            "ARCHIVED"

                                                            :

                                                            "ACTIVE"

                                                        )
                                                    }

                                                    className="
                                                        rounded-lg
                                                        border
                                                        px-3
                                                        py-2
                                                        text-sm
                                                    "

                                                >

                                                    {
                                                        subject.status === "ACTIVE"
                                                        ?
                                                        "Archive"
                                                        :
                                                        "Restore"
                                                    }

                                                </button>


                                            </div>


                                        </td>


                                    </tr>

                                )
                            )
                        }


                    </tbody>


                </table>


            </div>


        </section>

    );

}
