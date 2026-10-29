import { z } from "zod";

export const carouselContentSchema = z.object({
  carouselHeadline: z.string().describe("Creative and Catchy Headline Copy for the carousel headline"),
  carouselBodyText: z.string().describe("Captivating body text for the carousel body")
})

export const slideSchema = z.object({
  slide: carouselContentSchema
})


export const visualTextOnScreenSchema = z.object({
  visual: z.string().describe("Visual description"),
  textOnScreen: z.string().describe("Text on screen")
})

export const sceneSchema = z.object({
  scene: visualTextOnScreenSchema
})


export const contentPostSchema = z.object({
  id: z.string().describe("Generate using uuid"),
  date: z.string().describe("Date to post in the format of DD-MM-YYYY"),
  day: z.string().describe("Day of the week, e.g., Monday"),
  contentFormat: z.enum(["Static", "Carousel", "Reel"]),
  contentPillar: z.string().describe("Propose pillaer name"),
  headlineCopy: z.string().describe("Creative and Catchy Headline Copy"),
  bodyText: z.string().describe("Captivating body text"),
  carouselSlides: z
  .array(slideSchema)
  .min(3)
  .max(6)
  .describe("For Carousel content, return 3-5 slide objects. Each slide must contain the actual content for that slide."),
  reelScenes: z
  .array(sceneSchema)
  .min(3)
  .max(6)
  .describe("For Reel content, return 3-5 scene objects. Each scene must contain the actual content for that scene."),
  caption: z.string().describe("Caption for the post"),
  callToAction: z.string().describe("Call To Action"),
  hashtags: z.string().describe("3 Recommended Hashtags"),
  approved: z.boolean().default(false).describe("Approve the content"),
});


export const calendarPostsSchema = z.object({
  posts: z.array(contentPostSchema).describe("List of recommended posts"),
});