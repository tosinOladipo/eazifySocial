import type { calendarContentType } from "./calendarType";

export type projectType = {
  projectName: string;
  projectType: string;
};


export type createCalendarProjectApiType = {
    brandId: string;
    projectDetails: projectType;
    generatedCalendar: calendarContentType[];
}

export type projectResponseType = {
    id?: string;
    brandId: string;
    projectDetails: projectType
    generatedCalendar: calendarContentType[];
    createdAt?: string;
    updatedAt?: string;
}
