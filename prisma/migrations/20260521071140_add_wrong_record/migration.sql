-- CreateTable
CREATE TABLE "WrongRecord" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "wordId" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "userAnswer" TEXT,
    "attemptedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resolvedAt" DATETIME,
    CONSTRAINT "WrongRecord_wordId_fkey" FOREIGN KEY ("wordId") REFERENCES "Word" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "WrongRecord_wordId_idx" ON "WrongRecord"("wordId");

-- CreateIndex
CREATE INDEX "WrongRecord_resolvedAt_idx" ON "WrongRecord"("resolvedAt");
