import express from 'express'

import { createZernioProfile, getZernioProfile } from '../controllers/zernio/profile.zernio';

export default (router: express.Router) => {
    router.post('/zernio/create-profile', createZernioProfile);
    router.get('/zernio/get-profile/:username', getZernioProfile);
    return router;
}