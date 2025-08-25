import z from "zod";

export const formSchema = z.object({
  title: z
    .string()
    .min(3, "Atleast 3 characters required")
    .regex(/^[A-Za-z0-9\s:;,'"?!\-().]{2,100}$/, "Invalid book title"),
  date: z
    .string()
    .nonempty("Date is required")
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Invalid date format",
    }),
});

export type formSchemaType = z.infer<typeof formSchema>;
