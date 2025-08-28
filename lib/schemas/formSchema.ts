import z from "zod";

export const imageSchema = {
  size: 10 * 1024 * 1024,
  types: ["image/png", "image/jpeg", "image/jpg"],
};

export const formSchema = z.object({
  image: z
    .any()
    .refine((file) => file?.size <= imageSchema.size, "Max file size is 10MB")
    .refine(
      (file) => imageSchema.types.includes(file?.type),
      "Only .png, .jpg, and .jpeg format allowed."
    ),
  prompt: z
    .string()
    .min(3, { message: "Give a clear and concise Prompt" })
    .max(50, { message: "Prompt must be less than 50 characters" }),
  style: z.string().min(1, { message: "Please select a style" }),
});
