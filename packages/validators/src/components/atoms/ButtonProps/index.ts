import { z } from "zod";

export const buttonVariantSchema = z.enum(["primary", "secondary", "ghost"]);

export type ButtonVariant = z.infer<typeof buttonVariantSchema>;

const buttonPropsSchema = z.object({
  variant: buttonVariantSchema.optional(),
});

export type ButtonOwnProps = z.infer<typeof buttonPropsSchema>;

export default buttonPropsSchema;
