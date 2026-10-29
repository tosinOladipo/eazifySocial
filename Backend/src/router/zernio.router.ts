import express from 'express'

import { createZernioProfile } from '../controllers/zernio/profile.zernio';

export default (router: express.Router) => {
    router.post('/zernio/create-profile', createZernioProfile);
    return router;
}