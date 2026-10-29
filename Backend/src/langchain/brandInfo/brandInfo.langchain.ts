

import { ChatGoogle } from "@langchain/google/node";
import { BrandInfoSchema } from "./brandInfo.schema";
import { brandInfoPrompt } from "./brandInfo.prompt";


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
const structuredModel = model.withStructuredOutput(BrandInfoSchema);

// Create the chain
const chain = brandInfoPrompt.pipe(structuredModel);

// Supply custom input variables
export default async function brandInfoLangchain (website: string) {
  const input = {
    website: website,
  };

  const result = await chain.invoke(input);

  if (!result) {
        throw new Error("No Brand Info Generated");
  }
  return {"message":"Brand Info Generated Successfully", brand: result}
}

//main().catch(console.error);