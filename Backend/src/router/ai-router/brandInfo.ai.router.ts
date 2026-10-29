import express from 'express'
import { isAuthenticated } from '../../middlewares';
import {generateBrandInfo} from '../../controllers/ai-controllers/generateBrandInfo'


export default (router: express.Router) => {
    router.post('/ai/brand-info', generateBrandInfo);
    return router;
}