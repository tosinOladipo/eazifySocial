import express from 'express'
import authentication from './authentication.router';
import user from './user.router';
import brand from './brand.router';
import pillar from './pillar.router';
import brandInfo from './ai-router/brandInfo.ai.router';
import aiPillar from './ai-router/pillars.ai.router';
import aiCalendar from './ai-router/calendar.ai.router';
import zernio from './zernio.router';
import project from './project.router';


const router = express.Router();

export default (): express.Router => {
    authentication(router);
    user(router);
    brand(router);
    pillar(router);
    brandInfo(router);
    aiPillar(router);
    aiCalendar(router);
    zernio(router);
    project(router);
     return router;
}