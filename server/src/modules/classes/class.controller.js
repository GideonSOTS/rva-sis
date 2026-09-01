/**
 * Class Controller Module
 *
 * Handles HTTP requests related to Classes.
 *
 * Controllers validate requests and communicate with the service layer.
 */

import {

    createClassService,

    getClassByIdService,

    getClassesService,

    updateClassService,

    updateClassStatusService,

} from "./class.service.js";


import {

    createClassSchema,

    updateClassSchema,

    updateClassStatusSchema,

} from "./class.validation.js";



// Converts route parameters into valid numeric IDs.
function parseId(
    value
) {

    const id =
        Number(value);


    if (

        !Number.isInteger(id) ||

        id <= 0

    ) {

        return null;

    }


    return id;

}



// Gets all Classes.
export async function getClasses(
    req,
    res,
    next
) {

    try {

        const classes =
            await getClassesService(
                req.query.status
            );


        return res.json({

            classes,

        });


    } catch(error) {

        next(error);

    }

}


// Gets one Class.
export async function getClassById(
    req,
    res,
    next
) {

    const id =
        parseId(
            req.params.id
        );


    try {

        const classData =
            await getClassByIdService(
                id
            );


        return res.json({

            class:
                classData,

        });


    } catch(error) {

        next(error);

    }

}


// Creates a Class.
export async function createClass(
    req,
    res,
    next
) {

    const validation =
        createClassSchema.safeParse(
            req.body
        );


    if (!validation.success) {

        return res.status(400).json({

            message:
                "Validation failed.",

            errors:
                validation.error.flatten(),

        });

    }


    try {

        const classData =
            await createClassService(
                validation.data
            );


        return res.status(201).json({

            message:
                "Class created successfully.",

            class:
                classData,

        });


    } catch(error) {

        next(error);

    }

}


// Updates a Class.
export async function updateClass(
    req,
    res,
    next
) {

    const id =
        parseId(
            req.params.id
        );


    const validation =
        updateClassSchema.safeParse(
            req.body
        );


    if (!validation.success) {

        return res.status(400).json({

            message:
                "Validation failed.",

        });

    }


    try {

        const classData =
            await updateClassService(
                id,
                validation.data
            );


        return res.json({

            message:
                "Class updated successfully.",

            class:
                classData,

        });


    } catch(error) {

        next(error);

    }

}


// Updates Class status.
export async function updateClassStatus(
    req,
    res,
    next
) {

    const id =
        parseId(
            req.params.id
        );


    const validation =
        updateClassStatusSchema.safeParse(
            req.body
        );


    if (!validation.success) {

        return res.status(400).json({

            message:
                "Invalid status.",

        });

    }


    try {

        const classData =
            await updateClassStatusService(

                id,

                validation.data.status

            );


        return res.json({

            message:
                "Class status updated.",

            class:
                classData,

        });


    } catch(error) {

        next(error);

    }

}
