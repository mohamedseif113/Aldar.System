import { z } from "zod"

export const userSchema = z.object({
  name: z.string().min(3, "validation.minLength"),
  email: z.string().email("validation.email"),
  phone: z.string().min(8, "validation.minLength"),
  role: z.enum(["admin", "manager", "editor", "viewer"]),
  department: z.string().min(1, "validation.required"),
  status: z.enum(["active", "inactive"]),
})

export type UserFormData = z.infer<typeof userSchema>
