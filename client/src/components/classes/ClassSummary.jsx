/**
 * Class Summary Component
 *
 * Displays quick statistics about the school's classes.
 */


export default function ClassSummary({
    classes,
}) {


    const active =
        classes.filter(
            (item) =>
                item.status ===
                "ACTIVE"
        ).length;



    const archived =
        classes.filter(
            (item) =>
                item.status ===
                "ARCHIVED"
        ).length;



    const students =
        classes.reduce(
            (
                total,
                item
            ) =>
                total +
                (
                    item._count
                        ?.enrollments ??
                    0
                ),

            0
        );



    return (

        <section
    className="
    grid
    gap-4
    sm:grid-cols-2
    lg:grid-cols-4
    "
>


            <div className="rounded-xl bg-white border p-5">

    <p className="text-sm text-gray-500">
        Archived Classes
    </p>

    <h3 className="text-2xl font-bold">
        {
            archived
        }
    </h3>

</div>




            <div className="rounded-xl bg-white border p-5">

                <p className="text-sm text-gray-500">
                    Active Classes
                </p>

                <h3 className="text-2xl font-bold">
                    {
                        active
                    }
                </h3>

            </div>



            <div className="rounded-xl bg-white border p-5">

                <p className="text-sm text-gray-500">
                    Enrolled Students
                </p>


                <h3 className="text-2xl font-bold">
                    {
                        students
                    }
                </h3>

            </div>


        </section>

    );

}
