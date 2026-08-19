/*
  Warnings:

  - You are about to drop the `ParentProfile` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ParentStudent` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropIndex
DROP INDEX "ParentProfile_userId_key";

-- DropIndex
DROP INDEX "ParentStudent_parentId_studentId_key";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "ParentProfile";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "ParentStudent";
PRAGMA foreign_keys=on;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Student" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "admissionNo" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "middleName" TEXT,
    "dateOfBirth" DATETIME,
    "gender" TEXT NOT NULL,
    "address" TEXT,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "parentUserId" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Student_parentUserId_fkey" FOREIGN KEY ("parentUserId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Student" ("address", "admissionNo", "createdAt", "dateOfBirth", "firstName", "gender", "id", "lastName", "middleName", "status", "updatedAt") SELECT "address", "admissionNo", "createdAt", "dateOfBirth", "firstName", "gender", "id", "lastName", "middleName", "status", "updatedAt" FROM "Student";
DROP TABLE "Student";
ALTER TABLE "new_Student" RENAME TO "Student";
CREATE UNIQUE INDEX "Student_admissionNo_key" ON "Student"("admissionNo");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
