// import { createParentProfileService } from "./parent.service.js";

// import {
//     createParentProfileSchema,
// } from "./parent.validation.js";

// export async function createParentProfile(
//     req,
//     res,
//     next
// ) {
//     const validationResult =
//         createParentProfileSchema.safeParse(req.body);

//     if (!validationResult.success) {
//         return res.status(400).json({
//             message: "Validation failed.",
//             errors: validationResult.error.flatten(),
//         });
//     }

//     try {
//         const profile =
//             await createParentProfileService(
//                 validationResult.data
//             );

//         return res.status(201).json({
//             message: "Parent profile created successfully.",
//             profile,
//         });
//     } catch (error) {
//         next(error);
//     }
// }