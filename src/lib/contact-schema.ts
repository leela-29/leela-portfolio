import { z } from "zod";

/** What a visitor may send through the contact form. */
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name must be under 100 characters"),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message")
    .max(2000, "Message must be under 2000 characters"),
  /** Hidden field: a person leaves it empty, a bot fills it. */
  trap: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
