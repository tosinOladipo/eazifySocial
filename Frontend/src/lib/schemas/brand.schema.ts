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


//Logo Schema
export const logoSchema = z.object({
  logoImage: z
    .custom<FileList>()
    .refine((files) => files && files.length > 0, "Logo type is required"),
})


//Brand Kit Schema
export const brandKitSchema = z.object({
  primaryColor: z.string().min(2, "Primary color is required"),
  secondaryColor: z.string().min(2, "Secondary color is required"),
  primaryFont: z.string().min(2, "Primary fonts is required"),
  secondaryFont: z.string().min(2, "Secondary fonts is required"),
})




export type aiWebsiteSchemaFormData = z.infer<typeof aiWebsiteSchema>;
export type brandInfoSchemaFormData = z.infer<typeof brandInfoSchema>;
export type brandKitSchemaFormData = z.infer<typeof brandKitSchema>;
export type logoSchemaType = z.infer<typeof logoSchema>;