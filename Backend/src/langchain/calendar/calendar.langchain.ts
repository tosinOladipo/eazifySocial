

import { ChatGoogle } from "@langchain/google/node";
import { CalendarRequestType } from "../../types/calendarType";
import { calendarPostsSchema } from "./calendar.schema";
import { calendarPrompt } from "./calendar.prompt";


const geminiApiKey = process.env.GEMINI_API_KEY;

if (!geminiApiKey) {
  throw new Error("GEMINI_API_KEY is not set");
}


// Create the model
const model = new ChatGoogle({
  model: "gemini-3.5-flash",
  apiKey: geminiApiKey,
  temperature: 0.3,
});


// Bind the schema to the model
const structuredModel = model.withStructuredOutput(calendarPostsSchema);

// Create the chain
const chain = calendarPrompt.pipe(structuredModel);

// Supply custom input variables
export default async function calendarLangchain (calendarInput: CalendarRequestType) {
  const input = {
    website: calendarInput.brandInfo.website || "",
    brandName: calendarInput.brandInfo.brandName || "",
    description: calendarInput.brandInfo.description || "",
    targetAudience: calendarInput.brandInfo.targetAudience || "",
    productServices: calendarInput.brandInfo.productServices || "",
    industry: calendarInput.brandInfo.industry || "",
    country: calendarInput.brandInfo.country,

    tone: calendarInput.calendarInfo.tone,
    month: calendarInput.calendarInfo.month,
    year: calendarInput.calendarInfo.year,
    frequency: calendarInput.calendarInfo.frequency,
    static: calendarInput.calendarInfo.static,
    reels: calendarInput.calendarInfo.reels,
    carousels: calendarInput.calendarInfo.carousels,

    headlineWordCount: calendarInput.copySettings.headlineWordCount,
    bodyWordCount: calendarInput.copySettings.bodyWordCount,
    captionWordCount: calendarInput.copySettings.captionWordCount,

    contentPillars: calendarInput.contentPillars,
  };

  const result = await chain.invoke(input);

  if (!result) {
        throw new Error("No Brand Info Generated");
  }
  return {"message":"Brand Info Generated Successfully", result}
}

//main().catch(console.error);