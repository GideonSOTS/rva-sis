/**
 * Subjects Management Page
 *
 * Manages the school's master subject list.
 *
 * Subjects are independent records.
 *
 * They are later connected to classes through:
 *
 * Class
 *   ↓
 * ClassSubject
 *   ↓
 * Subject
 *
 * This prevents duplicate subjects like:
 *
 * Basic One Mathematics
 * SS One Mathematics
 *
 * Instead:
 *
 * Mathematics
 *      ↓
 * Basic One
 *      ↓
 * SS 1 Science
 */


import {
    useEffect,
    useState,
} from "react";


import AppLayout from
    "../../components/layout/AppLayout.jsx";


import SubjectSummary from
    "../../components/subjects/SubjectSummary.jsx";


import SubjectForm from
    "../../components/subjects/SubjectForm.jsx";


import SubjectTable from
    "../../components/subjects/SubjectTable.jsx";


import {

    getSubjects,

    createSubject,

    updateSubject,

    changeSubjectStatus,

} from "../../api/subjects.api.js";





export default function Subjects() {


    const [
        subjects,
        setSubjects,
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
        editingSubject,
        setEditingSubject,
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






    // Loads subjects when page opens.
    useEffect(() => {

        loadSubjects();

    }, []);





    // Retrieves subjects from backend.
    async function loadSubjects() {

        try {

            setLoading(true);


            const response =
                await getSubjects();



            setSubjects(
                response.subjects ?? []
            );


        }
        catch(error){

            setError(
                error.message ||
                "Unable to load subjects."
            );

        }
        finally {

            setLoading(false);

        }

    }





    // Opens blank form.
    function handleAdd(){

        setEditingSubject(null);

        setShowForm(true);

        setError("");

        setSuccess("");

    }






    // Opens edit form.
    function handleEdit(
        subject
    ){

        setEditingSubject(
            subject
        );

        setShowForm(true);

        setError("");

        setSuccess("");

    }






    // Closes form.
    function handleCancel(){

        setShowForm(false);

        setEditingSubject(null);

    }







    // Creates or updates subject.
    async function handleSubmit(
        data
    ){

        try {

            setSubmitting(true);

            setError("");

            setSuccess("");



            let response;



            if(editingSubject){

                response =
                    await updateSubject(

                        editingSubject.id,

                        data

                    );

            }
            else {

                response =
                    await createSubject(
                        data
                    );

            }





            setSuccess(
                response.message
            );


            setShowForm(false);

            setEditingSubject(null);


            await loadSubjects();



        }
        catch(error){

            setError(
                error.message ||
                "Unable to save subject."
            );

        }
        finally {

            setSubmitting(false);

        }

    }






    // Archives or restores subjects.
    async function handleChangeStatus(
        subject,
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
                `Are you sure you want to ${action} ${subject.name}?`
            )
        ){

            return;

        }




        try {

            setBusyId(
                subject.id
            );


            setError("");

            setSuccess("");



            const response =
                await changeSubjectStatus(

                    subject.id,

                    status

                );



            setSuccess(
                response.message
            );



            await loadSubjects();



        }
        catch(error){

            setError(
                error.message ||
                "Unable to update subject status."
            );

        }
        finally {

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
                        sm:justify-between
                        sm:items-center
                    ">


                        <div>

                            <h1 className="
                                text-2xl
                                font-bold
                            ">

                                Subjects

                            </h1>


                            <p className="
                                text-sm
                                text-gray-600
                            ">

                                Manage the school's subject catalogue.

                            </p>


                        </div>





                        {
                            !showForm &&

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

                                + Add Subject

                            </button>

                        }



                    </header>







                    {
                        error &&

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

                    }






                    {
                        success &&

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

                    }






                    <SubjectSummary

                        subjects={
                            subjects
                        }

                    />







                    {
                        showForm &&

                        <SubjectForm

                            key={

                                editingSubject?.id ??

                                "new-subject"

                            }


                            subject={

                                editingSubject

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

                    }







                    {
                        loading

                        ?

                        <div className="
                            rounded-xl
                            bg-white
                            p-10
                            text-center
                        ">

                            Loading subjects...

                        </div>


                        :

                        <SubjectTable

                            subjects={

                                subjects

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

                    }




                </div>


            </main>


        </AppLayout>

    );

}
