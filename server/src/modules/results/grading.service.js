/**
 * Grading Service
 *
 * This module converts calculated percentages into the school's
 * official letter grades and remarks.
 *
 * Centralizing grading rules here means the rest of the application
 * never needs scattered conditions such as:
 *
 * if (percentage >= 90) ...
 *
 * Current Basic School grading policy:
 *
 * 95–100 = A+
 * 90–94  = A
 * 85–89  = A-
 * 80–84  = B+
 * 75–79  = B
 * 70–74  = B-
 * 65–69  = C+
 * 60–64  = C
 * 55–59  = C-
 * 50–54  = D+
 * 45–49  = D
 * 40–44  = D-
 * Below 40 = F
 */


// Converts a percentage score into the school's official letter grade.
export function getGrade(
    percentage
) {
    if (percentage >= 95) {
        return "A+";
    }

    if (percentage >= 90) {
        return "A";
    }

    if (percentage >= 85) {
        return "A-";
    }

    if (percentage >= 80) {
        return "B+";
    }

    if (percentage >= 75) {
        return "B";
    }

    if (percentage >= 70) {
        return "B-";
    }

    if (percentage >= 65) {
        return "C+";
    }

    if (percentage >= 60) {
        return "C";
    }

    if (percentage >= 55) {
        return "C-";
    }

    if (percentage >= 50) {
        return "D+";
    }

    if (percentage >= 45) {
        return "D";
    }

    if (percentage >= 40) {
        return "D-";
    }

    return "F";
}


// Converts a grade into a short parent-friendly academic remark.
export function getGradeRemark(
    grade
) {
    const remarks = {
        "A+":
            "Outstanding",

        A:
            "Excellent",

        "A-":
            "Very Good",

        "B+":
            "Very Good",

        B:
            "Good",

        "B-":
            "Good",

        "C+":
            "Satisfactory",

        C:
            "Satisfactory",

        "C-":
            "Fair",

        "D+":
            "Needs Improvement",

        D:
            "Needs Improvement",

        "D-":
            "Needs Improvement",

        F:
            "Below Expectation",
    };

    return (
        remarks[grade] ??
        ""
    );
}


// Determines whether a calculated percentage meets the school's pass mark.
export function isPassingGrade(
    percentage
) {
    return percentage >= 40;
}


// Calculates both grade and remark for a percentage in one reusable operation.
export function gradePercentage(
    percentage
) {
    const grade =
        getGrade(
            percentage
        );

    return {
        grade,

        remark:
            getGradeRemark(
                grade
            ),

        passed:
            isPassingGrade(
                percentage
            ),
    };
}
