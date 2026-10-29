import brandInfoLangchain from "../../langchain/brandInfo/brandInfo.langchain";
import { inngest } from "../client";


export const generateBrandInfo = inngest.createFunction(
  { id: "generate-brand-info",
    triggers: { event: "app/brandInfo.generated" } },
  async ({ event, step }) => {
    const result = await step.run("handle-task", async () => {

        const brand = await brandInfoLangchain(event.data.website)
        console.log(brand)
        return { processed: true, id: event.data.id, brand };
    });
    console.log("result.brand", result.brand);
    return { message: `Task ${event.data.id} complete`, brand: result.brand };
  }
);

