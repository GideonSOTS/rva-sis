/**
 * Class Constants Module
 *
 * Defines the Nigerian educational structure used by the SIS.
 *
 * Important distinction:
 *
 * name:
 *   The actual class name displayed in the school.
 *   Example: Basic One, SS 1 Science
 *
 * level:
 *   The educational category/group the class belongs to.
 *   Example: Lower Basic, Upper Basic, SS Science
 *
 * Keeping these separate allows accurate:
 * - subject assignment
 * - reporting
 * - promotion workflows
 * - academic grouping
 */


export const CLASS_LEVELS = [

    "Creche",

    "Nursery",

    "Lower Basic",

    "Mid Basic",

    "Upper Basic",

    "SS Science",

    "SS Arts",

    "SS Commercial",

];



export const CLASS_NAMES = [

    "Creche",

    "Nursery One",
    "Nursery Two",
    "Nursery Three",

    "Basic One",
    "Basic Two",
    "Basic Three",

    "Basic Four",
    "Basic Five",

    "Basic Seven",
    "Basic Eight",
    "Basic Nine",

    "SS 1 Science",
    "SS 2 Science",
    "SS 3 Science",

    "SS 1 Arts",
    "SS 2 Arts",
    "SS 3 Arts",

    "SS 1 Commercial",
    "SS 2 Commercial",
    "SS 3 Commercial",

];



export const CLASS_LEVEL_MAP = {

    Creche: [
        "Creche",
    ],


    Nursery: [

        "Nursery One",
        "Nursery Two",
        "Nursery Three",

    ],


    "Lower Basic": [

        "Basic One",
        "Basic Two",
        "Basic Three",

    ],


    "Mid Basic": [

        "Basic Four",
        "Basic Five",

    ],


    "Upper Basic": [

        "Basic Seven",
        "Basic Eight",
        "Basic Nine",

    ],


    "SS Science": [

        "SS 1 Science",
        "SS 2 Science",
        "SS 3 Science",

    ],


    "SS Arts": [

        "SS 1 Arts",
        "SS 2 Arts",
        "SS 3 Arts",

    ],


    "SS Commercial": [

        "SS 1 Commercial",
        "SS 2 Commercial",
        "SS 3 Commercial",

    ],

};

export const CLASS_STATUS = [
    "ACTIVE",
    "ARCHIVED",
];
