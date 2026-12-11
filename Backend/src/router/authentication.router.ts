import express from 'express'

import {login, logout, signup, updateUserZernioProfile} from '../controllers/authentication';

export default (router: express.Router) => {
    router.post('/auth/signup', signup);
    router.post('/auth/login', login);
    router.post('/auth/logout', logout);
    router.put('/auth/add-zernio-id', updateUserZernioProfile)
    return router;
}