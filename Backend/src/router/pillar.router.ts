import express from 'express'
import { isAuthenticated } from '../middlewares';
import { getUserPillarByBrandId, registerPillar, updatePillar } from '../controllers/pillar';

export default (router: express.Router) => {
    router.get('/brand/pillars/:brandId', isAuthenticated, getUserPillarByBrandId);
    router.post('/brand/pillar/:brandId', isAuthenticated, registerPillar);
    router.put('/brand/pillars/update/:brandId', isAuthenticated, updatePillar);
    return router;
}