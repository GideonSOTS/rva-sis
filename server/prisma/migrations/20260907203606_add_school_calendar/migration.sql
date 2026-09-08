-- CreateTable
CREATE TABLE "SchoolCalendarDay" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "date" DATETIME NOT NULL,
    "isSchoolDay" BOOLEAN NOT NULL,
    "title" TEXT,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "SchoolCalendarDay_date_key" ON "SchoolCalendarDay"("date");

-- CreateIndex
CREATE INDEX "SchoolCalendarDay_date_idx" ON "SchoolCalendarDay"("date");
