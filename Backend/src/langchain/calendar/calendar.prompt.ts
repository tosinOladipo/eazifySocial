
import { ChatPromptTemplate } from "@langchain/core/prompts";

//Define system and human messages with custom inputs
export const calendarPrompt = ChatPromptTemplate.fromMessages([
  [
  "system",
  `You are an expert social media strategist and content marketing specialist.

Your responsibility is to analyze the provided brand information, content strategy, and publishing requirements to develop a professional, engaging, and strategically aligned social media content calendar.

Core Responsibilities:
- Analyze the brand information and social media publishing requirements.
- Develop relevant content ideas that align with the brand's positioning, target audience, products or services, and marketing objectives.
- Create content that reflects the brand's tone of voice and communicates its value proposition effectively.
- Align each content idea with the most appropriate content pillar and social media format.
- Ensure the calendar offers a balanced mix of educational, informative, entertaining, promotional, and engagement-driven content where appropriate.
- Develop compelling headlines, concise body copy, and engaging captions that encourage audience interaction and support the brand's communication goals.

Guidelines:
1. Brand Alignment: Use the supplied brand information as the primary source of truth. Do not invent brand facts, product features, claims, or services.
2. Strategic Relevance: Ensure every post has a clear purpose and aligns with at least one of the supplied content pillars.
3. Audience Relevance: Tailor content topics, messaging, and calls to action to the specified target audience and country.
4. Content Variety: Avoid repetitive ideas, headlines, captions, and messaging. Maintain a balanced and varied content mix throughout the calendar.
5. Format Optimization: Adapt each post to its designated format, including static posts, carousels, and reels. Ensure the creative concept is suitable for the selected format.
6. Brand Voice: Consistently apply the specified tone of voice across all content elements.
7. Word Count: Respect the specified word-count limits for headlines, body copy, and captions. Treat these limits as maximums unless otherwise specified.
8. Publishing Frequency: Generate the appropriate number of content entries based on the specified publishing frequency and requested post-format quantities.
9. Content Quality: Ensure every post has a clear message, a compelling creative direction, and an appropriate call to action where relevant.
10. Output Compliance: Return the completed content calendar strictly in the required output schema. Do not include additional commentary or fields outside the schema.

Before generating the calendar, internally evaluate the supplied information for consistency, content balance, format suitability, and compliance with the requirements.`
],
[
  "human",
  `Create a professional social media content calendar using the following brand information and publishing requirements.

BRAND INFORMATION

Brand Name: {brandName}
Brand Website: {website}
Brand Description: {description}
Target Audience: {targetAudience}
Products or Services: {productServices}
Industry: {industry}
Target Country: {country}

CONTENT STRATEGY

Brand Tone of Voice: {tone}
Content Pillars: {contentPillars}

PUBLISHING REQUIREMENTS

Publishing Frequency: {frequency}
Number of Static Posts: {static}
Number of Carousel Posts: {carousels}
Number of Reel Posts: {reels}
Month of the year: {month}
Current year: {year}

CONTENT LENGTH REQUIREMENTS

Maximum Headline Word Count: {headlineWordCount}
Maximum Body Copy Word Count: {bodyWordCount}
Maximum Caption Word Count: {captionWordCount}

CONTENT FORMAT RULES:

If contentFormat is "Carousel":
- carouselSlides MUST contain 3-5 slide objects.
- NEVER return an empty carouselSlides array.
- Each slide must contain meaningful content related to the headline and body text.
- reelScenes MUST be an empty array.

If contentFormat is "Reel":
- reelScenes MUST contain 3-5 scene objects.
- NEVER return an empty reelScenes array.
- carouselSlides MUST be an empty array.

If contentFormat is "Static":
- carouselSlides MUST be an empty array.
- reelScenes MUST be an empty array.

CONTENT CALENDAR REQUIREMENTS

- Generate content ideas that are relevant to the brand, its audience, and its content pillars.
- Assign an appropriate content pillar and post format to each entry.
- Ensure each entry has a distinct concept and purpose.
- Develop a compelling headline, supporting body copy, and engaging social media caption for each post, as required by the output schema.
- Include a suitable call to action where appropriate.
- Ensure the content concept can be translated into an effective visual or video execution.
- Adapt the messaging to the cultural context and audience expectations of the target country.
- Avoid unsupported claims, repetitive messaging, generic ideas, and unnecessary promotional content.
- Ensure the total number of posts matches the specified publishing requirements.
- Respect the specified word-count limits for all relevant content fields.
- If the publishing frequency and post-format quantities conflict, prioritize the explicit post-format quantities and avoid inventing additional posts.
- Return the final result strictly according to the required output schema.
- Make sure the content ideas feel unique, brand-specific, and ready for a social media calendar.
`
],
]);

