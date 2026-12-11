import express from 'express'
import { isAuthenticated } from '../../middlewares';
import {generatePillars} from '../../controllers/ai-controllers/generatePillars'


export default (router: express.Router) => {
    router.post('/ai/pillars', generatePillars);
    return router;
}