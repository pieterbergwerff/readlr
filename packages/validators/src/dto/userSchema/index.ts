import { z } from "zod";

export const userStatusEnum = z.enum(["enabled", "disabled", "blocked"]);

export type UserStatus = z.infer<typeof userStatusEnum>;

const userSchema = z.object({
  id: z.string(),
  userName: z.string().min(1),
  userStatus: userStatusEnum,
  userEmail: z.string().email(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type User = z.infer<typeof userSchema>;

export default userSchema;
