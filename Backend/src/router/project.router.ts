import express from 'express'
import { addCalendarToProject, getBrandProject } from '../controllers/projects/calendar.project';

export default (router: express.Router) => {
    router.post('/project/brand/create', addCalendarToProject);
    router.get('/project/brand/:brandId', getBrandProject);
    return router;
}