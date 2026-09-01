/**
 * Class Subjects Management Page
 *
 * Controls the relationship between classes and subjects.
 *
 * Example:
 *
 * SS 1 Science
 *   |
 *   ├ Mathematics
 *   ├ Physics
 *   ├ Chemistry
 *   └ Biology
 */


import {
    useEffect,
    useState,
} from "react";


import AppLayout from
    "../../components/layout/AppLayout.jsx";


import {
    getClasses,
} from "../../api/classes.api.js";


import {
    getSubjects,
} from "../../api/subjects.api.js";


import {

    getClassSubjects,

    assignSubjectToClass,

    removeSubjectFromClass,

} from "../../api/classSubjects.api.js";




export default function ClassSubjects(){


    const [
        classes,
        setClasses,
    ] = useState([]);



    const [
        subjects,
        setSubjects,
    ] = useState([]);



    const [
        selectedClass,
        setSelectedClass,
    ] = useState("");



    const [
        assignedSubjects,
        setAssignedSubjects,
    ] = useState([]);



    const [
        loading,
        setLoading,
    ] = useState(false);

   useEffect(() => {

    async function fetchData(){

        try {

            const classResponse =
                await getClasses();


            const subjectResponse =
                await getSubjects();



            setClasses(
                classResponse.classes ?? []
            );


            setSubjects(
                subjectResponse.subjects ?? []
            );


        }
        catch(error){

            console.error(
                "Failed to load class subject data:",
                error
            );

        }

    }



    fetchData();


}, []);



    async function handleClassChange(
        event
    ){

        const classId =
            event.target.value;


        setSelectedClass(
            classId
        );


        if(!classId){

            setAssignedSubjects([]);

            return;

        }



        const response =
            await getClassSubjects(
                classId
            );

          console.log(
    "Assigned subjects:",
    JSON.stringify(
        response.subjects,
        null,
        2
    )
);



        setAssignedSubjects(
  response.subjects ?? []
);

    }
   /**
 * Checks whether a subject is already attached to the selected class.
 *
 * Backend returns ClassSubject records, where the subject is nested:
 *
 * {
 *    id: 1,
 *    subject: {
 *        id: 5,
 *        name: "Mathematics"
 *    }
 * }
 *
 * This extracts the correct subject ID.
 */
/**
 * Checks whether a subject is already assigned to this class.
 *
 * ClassSubject is a junction record:
 *
 * {
 *   id: 10,
 *   classId: 1,
 *   subjectId: 3
 * }
 *
 * We compare using subjectId, not the ClassSubject id.
 */
function isAssigned(subjectId){

    return assignedSubjects.some(
        (item) =>
            Number(item.subjectId) === Number(subjectId)
    );

}



    async function toggleSubject(
        subject
    ){

        if(!selectedClass){

            return;

        }


        setLoading(true);

        try {

            if(
            isAssigned(
                subject.id
            )
        ){

            const assignment =
    assignedSubjects.find(
        (item) =>
            Number(item.subjectId) === Number(subject.id)
    );


if(assignment){

    await removeSubjectFromClass(
        selectedClass,
        assignment.subjectId
    );

}

        }
        else{

            await assignSubjectToClass(

                selectedClass,

                subject.id

            );

        }



        const response =
            await getClassSubjects(

                selectedClass

            );



     setAssignedSubjects(
  response.subjects ?? []
);

    }
    finally {
        setLoading(false);

    }
}






    return (

        <AppLayout>


            <main className="
                bg-gray-50
                min-h-screen
                p-6
            ">


                <div className="
                    max-w-5xl
                    mx-auto
                    space-y-6
                ">


                    <header>

                        <h1 className="
                            text-2xl
                            font-bold
                        ">

                            Class Subject Assignment

                        </h1>


                        <p className="text-gray-600">

                            Assign subjects offered by each class.

                        </p>


                    </header>





                    <div className="
                        rounded-xl
                        border
                        bg-white
                        p-5
                    ">


                        <label className="
                            block
                            mb-2
                            font-medium
                        ">

                            Select Class

                        </label>


                        <select

                            value={
                                selectedClass
                            }

                            onChange={
                                handleClassChange
                            }

                            className="
                                w-full
                                rounded-lg
                                border
                                p-3
                            "

                        >

                            <option value="">

                                Choose class

                            </option>



                            {
                                classes.map(

                                    (item)=>(

                                        <option

                                            key={
                                                item.id
                                            }

                                            value={
                                                item.id
                                            }

                                        >

                                            {
                                                item.name
                                            }

                                        </option>

                                    )

                                )
                            }


                        </select>


                    </div>





                    {
                        selectedClass &&

                        <div className="
                            rounded-xl
                            border
                            bg-white
                            p-5
                        ">


                            <h2 className="
                                mb-4
                                font-semibold
                            ">

                                Subjects

                            </h2>




                            <div className="
                                grid
                                gap-3
                                sm:grid-cols-2
                            ">


                                {
                                    subjects.map(

                                        (subject)=>(

                                            <label

                                                key={
                                                    subject.id
                                                }

                                                className="
                                                    flex
                                                    items-center
                                                    gap-3
                                                    rounded-lg
                                                    border
                                                    p-3
                                                "

                                            >

                                                <input

                                                    type="checkbox"

                                                    checked={
                                                        isAssigned(
                                                            subject.id
                                                        )
                                                    }

                                                    disabled={
                                                        loading
                                                    }

                                                    onChange={()=> 
                                                        toggleSubject(
                                                            subject
                                                        )
                                                    }

                                                />


                                                {
                                                    subject.name
                                                }


                                            </label>

                                        )

                                    )
                                }


                            </div>


                        </div>

                    }



                </div>


            </main>


        </AppLayout>

    );

}
