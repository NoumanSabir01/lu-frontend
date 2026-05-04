import { AppButton } from "@/components/common";
import type { SelectOption } from "@/types";
import { CheckCircle } from "lucide-react";
import {
  AFFECTED_APPOINTMENT_OPTIONS,
  CANCELLATION_REASON_OPTIONS,
  SIGNAL_TYPE_OPTIONS,
} from "../constants";
import type { OperationalSideEntryFormValues } from "../schema";

function resolveLabel(value: string, options: readonly SelectOption[]): string {
  return options.find((opt) => opt.value === value)?.label ?? value;
}

interface SubmissionResultProps {
  data: OperationalSideEntryFormValues;
  onReset: () => void;
}

interface ResultRowProps {
  label: string;
  value: string | undefined;
}

function ResultRow({ label, value }: ResultRowProps) {
  if (!value) return null;
  return (
    <div className="flex justify-between gap-4 py-2.5 border-b border-border/60 last:border-b-0">
      <span className="text-sm text-muted-foreground shrink-0">{label}</span>
      <span className="text-sm font-medium text-foreground text-right">
        {value}
      </span>
    </div>
  );
}

export function SubmissionResult({ data, onReset }: SubmissionResultProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-full bg-green-50">
          <CheckCircle className="size-5 text-green-600" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">
            Signal sent successfully
          </p>
          <p className="text-xs text-muted-foreground">
            The signal has been recorded.
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-border/60 bg-muted/30 px-4">
        <ResultRow
          label="Signal type"
          value={resolveLabel(data.signalType, SIGNAL_TYPE_OPTIONS)}
        />
        <ResultRow label="Patient ID" value={data.patientId} />
        <ResultRow
          label="Appointment"
          value={resolveLabel(
            data.affectedAppointment,
            AFFECTED_APPOINTMENT_OPTIONS,
          )}
        />
        <ResultRow
          label="Cancellation reason"
          value={resolveLabel(
            data.cancellationReason,
            CANCELLATION_REASON_OPTIONS,
          )}
        />
        <ResultRow label="Dentist initials" value={data.dentistInitials} />
        <ResultRow label="Note" value={data.note} />
      </div>

      <AppButton type="button" variant="secondary" onClick={onReset}>
        Send another signal
      </AppButton>
    </div>
  );
}
