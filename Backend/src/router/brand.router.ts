import express from 'express'
import multer from "multer";

import {getUserBrands, registerBrand, editBrandInfo, addBrandImage, uploadLogoImage, addBrandKitFontColor, editBrandKitLogo} from '../controllers/brand';
import { isAuthenticated } from '../middlewares';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
});

export default (router: express.Router) => {
    router.get('/brands/:userId', getUserBrands);
    router.post('/brands', registerBrand);
    router.post("/brands/logo", upload.single("logoImage"), uploadLogoImage);
    router.put('/brands/brandInfo/:id', editBrandInfo);
    router.put('/brands/brandKit/:id', addBrandKitFontColor);
    router.put('/brands/brandKit/logo/:id', editBrandKitLogo);
    router.put('/brands/brandImage/:id', isAuthenticated, addBrandImage);
    return router;
}