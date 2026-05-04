export const SIGNAL_TYPE_OPTIONS = [
  { value: "relevant_cancellation", label: "Relevant Cancellation" },
  { value: "no_show", label: "No Show" },
  { value: "rescheduled", label: "Rescheduled" },
] as const;

export const AFFECTED_APPOINTMENT_OPTIONS = [
  { value: "new_patient_flow", label: "New patient flow" },
  { value: "existing_appointment", label: "Existing appointment" },
] as const;

export const CANCELLATION_REASON_OPTIONS = [
  { value: "too_expensive", label: "Too expensive" },
  {
    value: "going_to_another_dental_practice",
    label: "Going to another dental practice",
  },
  { value: "not_convinced", label: "Not convinced" },
  { value: "not_satisfied", label: "Not satisfied" },
  { value: "other", label: "Other" },
] as const;
