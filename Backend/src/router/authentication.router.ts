import express from 'express'

import {login, logout, signup} from '../controllers/authentication';

export default (router: express.Router) => {
    router.post('/auth/signup', signup);
    router.post('/auth/login', login);
    router.post('/auth/logout', logout);
    return router;
}