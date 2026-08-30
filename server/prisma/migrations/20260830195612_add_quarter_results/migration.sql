-- AlterTable
ALTER TABLE "Assessment" ADD COLUMN "quarter" TEXT;

-- CreateTable
CREATE TABLE "Result" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "enrollmentId" INTEGER NOT NULL,
    "quarter" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "isComplete" BOOLEAN NOT NULL DEFAULT false,
    "overallAverage" REAL,
    "overallGrade" TEXT,
    "totalSubjects" INTEGER NOT NULL DEFAULT 0,
    "passedSubjects" INTEGER NOT NULL DEFAULT 0,
    "failedSubjects" INTEGER NOT NULL DEFAULT 0,
    "teacherComment" TEXT,
    "headTeacherComment" TEXT,
    "publishedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Result_enrollmentId_fkey" FOREIGN KEY ("enrollmentId") REFERENCES "Enrollment" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ResultSubject" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "resultId" INTEGER NOT NULL,
    "subjectId" INTEGER NOT NULL,
    "scoreEarned" REAL NOT NULL,
    "maxScore" REAL NOT NULL,
    "percentage" REAL,
    "grade" TEXT,
    "remark" TEXT,
    "isComplete" BOOLEAN NOT NULL DEFAULT false,
    "missingAssessmentCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "ResultSubject_resultId_fkey" FOREIGN KEY ("resultId") REFERENCES "Result" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ResultSubject_subjectId_fkey" FOREIGN KEY ("subjectId") REFERENCES "Subject" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Result_enrollmentId_quarter_key" ON "Result"("enrollmentId", "quarter");

-- CreateIndex
CREATE UNIQUE INDEX "ResultSubject_resultId_subjectId_key" ON "ResultSubject"("resultId", "subjectId");
