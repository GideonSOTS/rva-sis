/**
 * Class Table Component
 *
 * Displays all school classes.
 *
 * Shows:
 * - Class name
 * - Educational level
 * - Number of enrolled students
 * - Subjects attached
 * - Assessments
 * - Status
 */


function formatCount(
    value
){

    return value ?? 0;

}



// Displays classes and administrative actions.
export default function ClassTable({

    classes,

    busyId,

    onEdit,

    onChangeStatus,

}) {


    if(
        classes.length === 0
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

                    No Classes Found

                </h3>


                <p className="text-sm text-gray-500 mt-2">

                    Create your first class structure.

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

                                Class

                            </th>


                            <th className="px-4 py-3 text-left text-xs">

                                Level

                            </th>


                            <th className="px-4 py-3 text-left text-xs">

                                Students

                            </th>


                            <th className="px-4 py-3 text-left text-xs">

                                Subjects

                            </th>


                            <th className="px-4 py-3 text-left text-xs">

                                Status

                            </th>


                            <th className="px-4 py-3">

                                Actions

                            </th>


                        </tr>


                    </thead>



                    <tbody className="divide-y">


                        {
                            classes.map(
                                (
                                    item
                                ) => (

                                    <tr
                                        key={
                                            item.id
                                        }
                                    >


                                        <td className="px-4 py-4 font-medium">

                                            {
                                                item.name
                                            }

                                        </td>



                                        <td className="px-4 py-4">

                                            {
                                                item.level
                                            }

                                        </td>



                                        <td className="px-4 py-4">

                                            {
                                                formatCount(
                                                    item._count?.enrollments
                                                )
                                            }

                                        </td>



                                        <td className="px-4 py-4">

                                            {
                                                formatCount(
                                                    item._count?.subjects
                                                )
                                            }

                                        </td>



                                        <td className="px-4 py-4">


                                            <span
                                                className={

                                                    item.status ===
                                                    "ACTIVE"

                                                    ?

                                                    "rounded-full bg-green-100 px-3 py-1 text-xs text-green-700"

                                                    :

                                                    "rounded-full bg-gray-100 px-3 py-1 text-xs"

                                                }
                                            >

                                                {
                                                    item.status
                                                }

                                            </span>


                                        </td>



                                        <td className="px-4 py-4">


                                            <div className="flex gap-2">


                                                <button

                                                    onClick={() =>
                                                        onEdit(
                                                            item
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
                                                        busyId === item.id
                                                    }

                                                    onClick={() =>
                                                        onChangeStatus(

                                                            item,

                                                            item.status ===
                                                            "ACTIVE"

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
                                                        item.status ===
                                                        "ACTIVE"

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
