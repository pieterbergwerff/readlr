import { z } from "zod";

const iconButtonPropsSchema = z.object({
  label: z.string().optional(),
});

export type IconButtonOwnProps = z.infer<typeof iconButtonPropsSchema>;

export default iconButtonPropsSchema;
