-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Attendance" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "enrollmentId" INTEGER NOT NULL,
    "date" DATETIME NOT NULL,
    "status" TEXT,
    "arrivedAt" DATETIME,
    "arrivedByUserId" INTEGER,
    "arrivalSource" TEXT,
    "inClassAt" DATETIME,
    "inClassByUserId" INTEGER,
    "classSource" TEXT,
    "leftAt" DATETIME,
    "leftByUserId" INTEGER,
    "departureSource" TEXT,
    "remarks" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Attendance_enrollmentId_fkey" FOREIGN KEY ("enrollmentId") REFERENCES "Enrollment" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Attendance" ("createdAt", "date", "enrollmentId", "id", "remarks", "status", "updatedAt") SELECT "createdAt", "date", "enrollmentId", "id", "remarks", "status", "updatedAt" FROM "Attendance";
DROP TABLE "Attendance";
ALTER TABLE "new_Attendance" RENAME TO "Attendance";
CREATE INDEX "Attendance_date_idx" ON "Attendance"("date");
CREATE INDEX "Attendance_enrollmentId_idx" ON "Attendance"("enrollmentId");
CREATE UNIQUE INDEX "Attendance_enrollmentId_date_key" ON "Attendance"("enrollmentId", "date");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
