import { z } from "zod";


//Website Schema
export const aiWebsiteSchema = z.object({
  website: z
    .string()
    .min(2, "Email is required"),
})


//Brand Info Schema
export const brandInfoSchema = z.object({
  brandName: z.string().min(2, "Brand name is required"),
  userId: z.string().min(2, "User ID is required"),
  website: z.string(),
  description: z.string().min(2, "Description is required"),
  targetAudience: z.string().min(2, "Target audience is required"),
  productServices: z.string().min(2, "Product services is required"),
  industry: z.string().min(2, "Industry is required"),
  country: z.string().min(2, "Country is required"),
  zernioId: z.string()
})





export type aiWebsiteSchemaFormData = z.infer<typeof aiWebsiteSchema>;
export type brandInfoSchemaFormData = z.infer<typeof brandInfoSchema>;