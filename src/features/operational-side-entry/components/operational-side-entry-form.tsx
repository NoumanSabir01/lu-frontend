"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";

import { AppButton } from "@/components/common";
import {
  InputField,
  RadioGroupField,
  SelectField,
  TextareaField,
} from "@/components/common/form-fields";

import {
  AFFECTED_APPOINTMENT_OPTIONS,
  CANCELLATION_REASON_OPTIONS,
  SIGNAL_TYPE_OPTIONS,
} from "../constants";
import {
  operationalSideEntrySchema,
  type OperationalSideEntryFormValues,
} from "../schema";

interface OperationalSideEntryFormProps {
  onSubmit: (values: OperationalSideEntryFormValues) => void;
}

export function OperationalSideEntryForm({
  onSubmit,
}: OperationalSideEntryFormProps) {
  const form = useForm<OperationalSideEntryFormValues>({
    resolver: zodResolver(operationalSideEntrySchema),
    mode: "onChange",
    defaultValues: {
      signalType: "",
      patientId: "",
      affectedAppointment: undefined,
      cancellationReason: "",
      dentistInitials: "",
      note: "",
    },
  });

  const { isValid, isSubmitting } = form.formState;

  const affectedAppointment = useWatch({
    control: form.control,
    name: "affectedAppointment",
  });

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-6"
      noValidate
    >
      <SelectField
        control={form.control}
        name="signalType"
        label="Signal type"
        placeholder="Select signal type"
        options={SIGNAL_TYPE_OPTIONS}
      />

      <InputField
        control={form.control}
        name="patientId"
        label="Patient ID"
        placeholder="Enter patient ID"
        optional
      />

      <RadioGroupField
        control={form.control}
        name="affectedAppointment"
        label="Affected appointment"
        options={AFFECTED_APPOINTMENT_OPTIONS}
      />

      {affectedAppointment === "new_patient_flow" && (
        <p className="-mt-3! text-[13px] text-muted-foreground">
          New patient flow interrupted
        </p>
      )}

      <SelectField
        control={form.control}
        name="cancellationReason"
        label="Cancellation reason"
        placeholder="Select reason"
        options={CANCELLATION_REASON_OPTIONS}
      />

      <InputField
        control={form.control}
        name="dentistInitials"
        label="Dentist initials"
        placeholder="Enter initials"
      />

      <TextareaField control={form.control} name="note" label="Note" optional />

      <p className="text-[13px] text-[#707685] leading-relaxed">
        This signal will appear as a task in the{"\n"}Communicator Desk.
      </p>

      <AppButton
        type="submit"
        variant="primary"
        disabled={!isValid || isSubmitting}
      >
        Send signal
      </AppButton>
    </form>
  );
}
