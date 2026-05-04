"use client";

import {
  OperationalSideEntryForm,
  SubmissionResult,
  type OperationalSideEntryFormValues,
} from "@/features/operational-side-entry";
import { useState } from "react";

export default function Home() {
  const [submittedData, setSubmittedData] =
    useState<OperationalSideEntryFormValues | null>(null);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4 sm:p-8">
      <div className="w-full max-w-[420px] rounded-2xl bg-card p-6 shadow-lg sm:p-8">
        <h1 className="mb-6 text-xl font-semibold text-card-foreground">
          Operational Side Entry
        </h1>

        {submittedData ? (
          <SubmissionResult
            data={submittedData}
            onReset={() => setSubmittedData(null)}
          />
        ) : (
          <OperationalSideEntryForm onSubmit={setSubmittedData} />
        )}
      </div>
    </main>
  );
}
