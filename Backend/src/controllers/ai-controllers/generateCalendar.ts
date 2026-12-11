import express from 'express'
import calendarLangchain from '../../langchain/calendar/calendar.langchain';
import { CalendarRequestType } from '../../types/calendarType';


// this is the function that will be called when the user wants to generate a brand information
export const generateCalendar = async (req: express.Request, res: express.Response) => {
    try {
        const calendarInfo = req.body as CalendarRequestType;
        if (
            !calendarInfo?.brandInfo ||
            !calendarInfo?.calendarInfo ||
            !calendarInfo?.copySettings ||
            !calendarInfo?.contentPillars?.length
        ) {
            return res.status(400).json({ message: "Missing required calendar fields" });
        }
        const calendar = await calendarLangchain(calendarInfo);
        return res.status(200).json({message: "Calendar generated successfully", calendar});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }

}