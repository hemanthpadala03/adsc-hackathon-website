import { z } from "zod";

export const experienceLevels = [
  { value: "beginner", label: "Beginner" },
  { value: "some", label: "Some experience" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
] as const;

const levelValues = experienceLevels.map((level) => level.value) as [
  (typeof experienceLevels)[number]["value"],
  ...(typeof experienceLevels)[number]["value"][],
];

export const registrationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Please use at most 100 characters."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "This email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  organisation: z
    .string()
    .trim()
    .min(2, "Please enter your university or organisation.")
    .max(150, "Please use at most 150 characters."),
  fieldOfStudy: z
    .string()
    .trim()
    .min(2, "Please enter your field of study.")
    .max(150, "Please use at most 150 characters."),
  experienceLevel: z.enum(levelValues, {
    error: "Please choose your experience level.",
  }),
  dietaryNeeds: z.string().trim().max(300, "Please use at most 300 characters."),
  consent: z.literal("on", {
    error: "Please confirm that you agree to the privacy notice.",
  }),
});

export type RegistrationInput = z.infer<typeof registrationSchema>;

export const fieldNames = [
  "name",
  "email",
  "organisation",
  "fieldOfStudy",
  "experienceLevel",
  "dietaryNeeds",
  "consent",
] as const;
