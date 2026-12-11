import express from 'express'
import { calendarProjectRequestType } from '../../types/projectType';
import { createCalenderProject, getBrandProjects } from '../../db/project.schema';


// this is the function that will be called when the user wants to generate a brand information
export const addCalendarToProject = async (req: express.Request, res: express.Response) => {
    try {
        const projectInfo = req.body as calendarProjectRequestType;
        if (
            !projectInfo?.brandId ||
            !projectInfo?.projectDetails ||
            !projectInfo?.generatedCalendar
        ) {
            return res.status(400).json({ message: "Missing required project fields" });
        }
        const project = await createCalenderProject(
            projectInfo.brandId,
            projectInfo.projectDetails,
            projectInfo.generatedCalendar
        );
        return res.status(200).json({message: "Project created successfully", project});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }

}


export const getBrandProject = async (req: express.Request, res: express.Response) => {
    try {
        const brandId = req.params.brandId as string;
        const project = await getBrandProjects(brandId);
        if (!project) {
            return res.status(404).json({message: "Projects not found"});
        }
        return res.status(200).json({message: "Projects fetched successfully", project});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}