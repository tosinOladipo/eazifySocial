import { z } from "zod";


// 1. Define the structure the AI must return
export const BrandInfoSchema = z.object({
  brandName: z.string().describe("Name of the brand"),
  website: z.string().describe("Website of the brand if available else empty string"),
  description: z.string().describe("Description of the brand"),
  targetAudience: z.string().describe("Target audience of the brand"),
  productServices: z.string().describe("Product/Service of the brand"),
  industry: z.string().describe("Industry of the brand"),
  country: z.string().describe("Country of the brand"),
  
});