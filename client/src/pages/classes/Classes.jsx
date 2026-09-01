/**
 * Classes Management Page
 *
 * Manages the school's permanent class structure.
 *
 * Flow:
 *
 * Educational Level
 *        ↓
 * Class Name
 *        ↓
 * Subjects
 *        ↓
 * Enrollments
 *
 * Classes are archived instead of deleted because
 * historical student records depend on them.
 */


import {
    useEffect,
    useState,
} from "react";


import AppLayout from
    "../../components/layout/AppLayout.jsx";


import ClassSummary from
    "../../components/classes/ClassSummary.jsx";


import ClassForm from
    "../../components/classes/ClassForm.jsx";


import ClassTable from
    "../../components/classes/ClassTable.jsx";


import {

    getClasses,

    createClass,

    updateClass,

    changeClassStatus,

} from "../../api/classes.api.js";




// Controls Class management workflow.
export default function Classes() {


    const [

        classes,

        setClasses,

    ] = useState([]);



    const [

        loading,

        setLoading,

    ] = useState(true);



    const [

        showForm,

        setShowForm,

    ] = useState(false);



    const [

        editingClass,

        setEditingClass,

    ] = useState(null);



    const [

        submitting,

        setSubmitting,

    ] = useState(false);



    const [

        busyId,

        setBusyId,

    ] = useState(null);



    const [

        error,

        setError,

    ] = useState("");



    const [

        success,

        setSuccess,

    ] = useState("");





    // Loads all classes when page opens.
    useEffect(() => {


        loadClasses();


    }, []);





    // Retrieves classes from backend.
    async function loadClasses(){

        try {


            setLoading(true);


            const response =

                await getClasses();



            setClasses(

                response.classes ?? []

            );


        }

        catch(error){


            setError(

                error.message ||

                "Unable to load classes."

            );


        }

        finally{


            setLoading(false);


        }

    }





    // Opens empty form for creating a class.
    function handleAdd(){


        setEditingClass(null);


        setShowForm(true);


        setError("");

        setSuccess("");

    }






    // Opens form with existing class data.
    function handleEdit(
        classData
    ){

        setEditingClass(
            classData
        );


        setShowForm(true);


    }






    // Closes the form.
    function handleCancel(){


        setShowForm(false);


        setEditingClass(null);


    }






    // Creates or updates a class.
    async function handleSubmit(
        data
    ){


        try{


            setSubmitting(true);


            setError("");

            setSuccess("");



            let response;



            if(
                editingClass
            ){

                response =

                    await updateClass(

                        editingClass.id,

                        data

                    );

            }

            else{


                response =

                    await createClass(

                        data

                    );

            }





            setSuccess(

                response.message

            );



            setShowForm(false);


            setEditingClass(null);



            await loadClasses();



        }

        catch(error){


            setError(

                error.message ||

                "Unable to save class."

            );

        }

        finally{


            setSubmitting(false);


        }


    }







    // Archives or restores a class.
    async function handleChangeStatus(

        classData,

        status

    ){


        const action =

            status === "ARCHIVED"

            ?

            "archive"

            :

            "restore";




        if(
            !window.confirm(
                `Are you sure you want to ${action} ${classData.name}?`
            )
        ){

            return;

        }





        try{


            setBusyId(

                classData.id

            );


            setError("");

            setSuccess("");



            const response =

                await changeClassStatus(

                    classData.id,

                    status

                );



            setSuccess(

                response.message

            );



            await loadClasses();



        }

        catch(error){


            setError(

                error.message ||

                "Unable to update class status."

            );


        }

        finally{


            setBusyId(null);


        }


    }





    return (

        <AppLayout>


            <main className="
                min-h-screen
                bg-gray-50
                p-4
                sm:p-6
            ">


                <div className="
                    mx-auto
                    max-w-7xl
                    space-y-6
                ">


                    <header className="
                        flex
                        flex-col
                        gap-3
                        sm:flex-row
                        sm:items-center
                        sm:justify-between
                    ">


                        <div>


                            <h1 className="
                                text-2xl
                                font-bold
                                text-gray-900
                            ">

                                Classes

                            </h1>



                            <p className="
                                text-sm
                                text-gray-600
                            ">

                                Manage Nigerian school class structure.

                            </p>


                        </div>





                        {
                            !showForm &&

                            (

                                <button

                                    onClick={
                                        handleAdd
                                    }

                                    className="
                                        rounded-lg
                                        bg-gray-900
                                        px-4
                                        py-2.5
                                        text-white
                                    "

                                >

                                    + Add Class


                                </button>

                            )

                        }



                    </header>





                    {
                        error &&

                        (

                            <div className="
                                rounded-lg
                                border
                                border-red-200
                                bg-red-50
                                p-4
                                text-red-700
                            ">

                                {error}

                            </div>

                        )

                    }




                    {
                        success &&

                        (

                            <div className="
                                rounded-lg
                                border
                                border-green-200
                                bg-green-50
                                p-4
                                text-green-700
                            ">

                                {success}

                            </div>

                        )

                    }





                    <ClassSummary

                        classes={
                            classes
                        }

                    />





                    {
                        showForm &&

                        (

                            <ClassForm

                                key={

                                    editingClass?.id ??

                                    "new-class"

                                }

                                classData={

                                    editingClass

                                }


                                submitting={

                                    submitting

                                }


                                onSubmit={

                                    handleSubmit

                                }


                                onCancel={

                                    handleCancel

                                }

                            />

                        )

                    }






                    {
                        loading

                        ?

                        (

                            <div className="
                                rounded-xl
                                bg-white
                                p-10
                                text-center
                            ">

                                Loading classes...

                            </div>

                        )


                        :


                        (

                            <ClassTable


                                classes={

                                    classes

                                }


                                busyId={

                                    busyId

                                }


                                onEdit={

                                    handleEdit

                                }


                                onChangeStatus={

                                    handleChangeStatus

                                }


                            />

                        )

                    }



                </div>


            </main>


        </AppLayout>

    );


}
