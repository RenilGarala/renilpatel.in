import { z } from "zod";

export const formSchema = z.object({
  firstname: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50),
  lastname: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50),
  email: z.string().email("Please enter a valid email address").max(50),
  message: z.string().min(2, "Message must be at least 2 characters").max(500),
});
