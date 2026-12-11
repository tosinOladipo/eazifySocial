import express from 'express'
import { isAuthenticated } from '../middlewares';
import { getUserPillarByBrandId, registerPillar, updatePillar } from '../controllers/pillar';

export default (router: express.Router) => {
    router.get('/pillars/brand/:brandId', getUserPillarByBrandId);
    router.post('/pillars/brand/:brandId', registerPillar);
    router.put('/pillars/brand/:brandId', updatePillar);
    return router;
}