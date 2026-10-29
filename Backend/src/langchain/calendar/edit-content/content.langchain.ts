

import { ChatGoogle } from "@langchain/google/node";
import { contentSchema } from "./content-schema";
import { editContentPrompt } from "./content.prompt";
import { calendarContentType, promptMessageType } from "../../../types/contentType";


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
const structuredModel = model.withStructuredOutput(contentSchema);

// Create the chain
const chain = editContentPrompt.pipe(structuredModel);

// Supply custom input variables
export default async function contentLangchain (contentInput: calendarContentType, prompt: promptMessageType) {
  const input = {
    id:contentInput.id,
    date:contentInput.day,
    day:contentInput.day,
    headlineCopy:contentInput.headlineCopy,
    bodyText:contentInput.bodyText,
    contentFormat:contentInput.contentFormat,
    carouselSlides:contentInput.carouselSlides,
    reelScenes:contentInput.reelScenes,
    caption:contentInput.caption,
    callToAction:contentInput.callToAction,
    hashtags:contentInput.hashtags,
    contentPillar:contentInput.contentPillar,
    message:prompt.message,
  };

  const result = await chain.invoke(input);

  if (!result) {
        throw new Error("No Brand Info Generated");
  }
  return {"message":"Brand Info Generated Successfully", result}
}

//main().catch(console.error);