import { z } from "zod"

export const loginSchema = z.object({
  username: z.string().min(1, "validation.required"),
  password: z.string().min(1, "validation.required"),
  rememberMe: z.boolean().optional(),
})

export type LoginFormData = z.infer<typeof loginSchema>
