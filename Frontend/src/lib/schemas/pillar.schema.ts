import { z } from "zod";


//Pillar Info Schema
export const pillarInfoSchema = z.object({
  pillarTitle: z.string().min(2, "Pillar title is required"),
  pillarObjective: z.string().min(2, "Pillar objective is required"),
})


//Pillar Array Schema
export const pillarArraySchema = z.array(pillarInfoSchema)



//Pillar Info Schema
export const pillarSchema = z.object({
  brandId: z.string().min(2, "Brand ID is required"),
  pillarContent: z.array(pillarInfoSchema),
})


//Pillar Form Info Schema
export const pillarFormInfoSchema = z.object({
  brandName: z.string().min(2, "Brand name is required"),
  website: z.string(),
  description: z.string().min(2, "Description is required"),
  targetAudience: z.string().min(2, "Target audience is required"),
  productServices: z.string().min(2, "Product services is required"),
  industry: z.string().min(2, "Industry is required")
})


export type pillarArraySchemaFormData = z.infer<typeof pillarArraySchema>;
export type pillarInfoSchemaFormData = z.infer<typeof pillarInfoSchema>;
export type pillarSchemaFormData = z.infer<typeof pillarSchema>;
export type pillarFormInfoSchemaFormData = z.infer<typeof pillarFormInfoSchema>;