/**
 * Subject Summary Component
 *
 * Displays quick statistics about subjects.
 *
 * Shows:
 * - Total subjects
 * - Active subjects
 * - Archived subjects
 */


export default function SubjectSummary({
    subjects,
}) {


    const active =
        subjects.filter(
            (subject) =>
                subject.status === "ACTIVE"
        ).length;



    const archived =
        subjects.filter(
            (subject) =>
                subject.status === "ARCHIVED"
        ).length;



    return (

        <section
            className="
                grid
                gap-4
                sm:grid-cols-3
            "
        >


            <div className="
                rounded-xl
                border
                bg-white
                p-5
            ">

                <p className="text-sm text-gray-500">
                    Total Subjects
                </p>


                <h3 className="text-2xl font-bold">
                    {
                        subjects.length
                    }
                </h3>

            </div>




            <div className="
                rounded-xl
                border
                bg-white
                p-5
            ">

                <p className="text-sm text-gray-500">
                    Active Subjects
                </p>


                <h3 className="text-2xl font-bold">
                    {
                        active
                    }
                </h3>

            </div>





            <div className="
                rounded-xl
                border
                bg-white
                p-5
            ">

                <p className="text-sm text-gray-500">
                    Archived Subjects
                </p>


                <h3 className="text-2xl font-bold">
                    {
                        archived
                    }
                </h3>

            </div>



        </section>

    );

}
