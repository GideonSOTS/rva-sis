// import { AppError } from "../../utils/AppError.js";

// import {
//     createParentProfile,
//     findParentProfileByUserId,
// } from "./parent.repository.js";

// export async function createParentProfileService(data) {
//     const existingProfile =
//         await findParentProfileByUserId(data.userId);

//     if (existingProfile) {
//         throw new AppError(
//             "Parent profile already exists.",
//             409
//         );
//     }

//     return createParentProfile(data);
// }