

import { ChatGoogle } from "@langchain/google/node";
import { PillarsSchema } from "./pillar.schema";
import { pillarPrompt } from "./pillar.prompt";
import { BrandInfoType } from "../../types/brandType";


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
const structuredModel = model.withStructuredOutput(PillarsSchema);

// Create the chain
const chain = pillarPrompt.pipe(structuredModel);

// Supply custom input variables
export default async function pillarLangchain (brandInfo: BrandInfoType) {
  const input = {
    website: brandInfo.website,
    brandName: brandInfo.brandName,
    description: brandInfo.description,
    targetAudience: brandInfo.targetAudience,
    productServices: brandInfo.productServices,
    industry: brandInfo.industry,
    country: brandInfo.country,
  };

  const result = await chain.invoke(input);

  if (!result) {
        throw new Error("No Brand Info Generated");
  }
  return {"message":"Brand Info Generated Successfully", result}
}

//main().catch(console.error);