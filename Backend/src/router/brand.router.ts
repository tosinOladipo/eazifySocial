import express from 'express'

import {getUserBrands, registerBrand, editBrandInfo, addBrandKit, addBrandImage} from '../controllers/brand';
import { isAuthenticated } from '../middlewares';

export default (router: express.Router) => {
    router.get('/users/brands/:userId', isAuthenticated, getUserBrands);
    router.post('/users/brand/:userId', isAuthenticated, registerBrand);
    router.put('/brands/brandInfo/:id', isAuthenticated, editBrandInfo);
    router.put('/brands/brandKit/:id', isAuthenticated, addBrandKit);
    router.put('/brands/brandImage/:id', isAuthenticated, addBrandImage);
    return router;
}