import { projectType } from "../db/project.schema";
import { calendarContentType } from "./calendarType";


export type calendarProjectRequestType = {
    brandId: string;
    generatedCalendar: calendarContentType[];
    projectDetails: projectType;
}