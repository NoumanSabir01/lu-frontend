import { z } from "zod";

export const operationalSideEntrySchema = z.object({
  signalType: z.string().min(1, "Signal type is required"),
  patientId: z.string().optional(),
  affectedAppointment: z.enum(["new_patient_flow", "existing_appointment"], {
    message: "Please select an appointment type",
  }),
  cancellationReason: z.string().min(1, "Cancellation reason is required"),
  dentistInitials: z.string().min(1, "Dentist initials are required"),
  note: z.string().optional(),
});

export type OperationalSideEntryFormValues = z.infer<
  typeof operationalSideEntrySchema
>;
