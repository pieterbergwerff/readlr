import { z } from "zod";

const fetchStatusPropsSchema = z.object({
  lastSync: z.string(),
});

export type FetchStatusProps = z.infer<typeof fetchStatusPropsSchema>;

export default fetchStatusPropsSchema;
