import express from 'express'
import contentLangchain from '../../langchain/calendar/edit-content/content.langchain';
import { editCalendarContentType } from '../../types/contentType';


// this is the function that will be called when the user wants to generate a brand information
export const generateContent = async (req: express.Request, res: express.Response) => {
    try {
        const contentInfo = req.body as editCalendarContentType;
       const content = await contentLangchain(contentInfo)
        return res.status(200).json({message: "Content generated successfully", content});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }

}