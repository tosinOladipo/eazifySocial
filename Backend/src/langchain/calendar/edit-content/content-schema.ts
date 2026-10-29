import { z } from "zod";
import { contentPostSchema } from "../calendar.schema";



export const contentSchema = z.object({
    content: z.object({contentPostSchema}).describe("edited posts")
})