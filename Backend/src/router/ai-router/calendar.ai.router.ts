import express from 'express'
import { isAuthenticated } from '../../middlewares';
import { generateCalendar } from '../../controllers/ai-controllers/generateCalendar';
import { generateContent } from '../../controllers/ai-controllers/generateEditContent';


export default (router: express.Router) => {
    router.post('/ai/calendar', isAuthenticated, generateCalendar);
    router.post('/ai/calendar/content', isAuthenticated, generateContent);
    return router;
}