import express from 'express'
import { createBrand, getBrandByUserId, updateBrandImageById, updateBrandInfoById, updateBrandKitFontColor, updateBrandKitLogo } from '../db/brand.schema';
import { uploadImage } from '../helpers/imagekit';

export const getUserBrands = async (req: express.Request, res: express.Response) => {
    try {
        const userId = req.params.userId as string;
        const brands = await getBrandByUserId(userId);
        if (!brands) {
            return res.status(404).json({message: "Brands not found"});
        }
        return res.status(200).json({message: "Brands fetched successfully", brands});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}


export const registerBrand = async (req:express.Request, res:express.Response) => {
    console.log(req.body);
    try {
        const {brandName, userId, website, description, targetAudience, productServices, industry, country, zernioId} = req.body.brandInfo;
        if(!userId || !brandName || !description || !industry ){
            return res.status(400).json({message: "Brand name and description are required"});
        }
        const brand = await createBrand(userId, {brandName, website, description, targetAudience, productServices, industry, country}, zernioId);
        if (!brand) {
            return res.status(404).json({message: "Brand not created"});
        }
        return res.status(200).json({message: "Brand created successfully", brand});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}


export const editBrandInfo = async (req:express.Request, res:express.Response) => {
    try {
        const brandId = req.params.id as string;
        const {brandName, website, description, targetAudience, productServices, industry, country} = req.body;
        if(!brandId){
            return res.status(400).json({message: "Brand name and description are required"});
        }
        const brand = await updateBrandInfoById(brandId, {brandName, website, description, targetAudience, productServices, industry, country});
        if (!brand) {
            return res.status(404).json({message: "Brand not updated"});
        }
        return res.status(200).json({message: "Brand updated successfully", brand: brand});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}


export const uploadLogoImage = async (req:express.Request, res:express.Response) => {
    try {
        const logoImage = req.file;

        if (!logoImage) {
      return res.status(400).json({
        message: "Logo image is required",
      });
    }

    const imageUrl = await uploadImage(logoImage);

        if (!imageUrl) {
      return res.status(400).json({
        message: "Image not uploaded",
      });
    }
    
    return res.status(200).json({
      message: "Image uploaded successfully",
      imageUrl,
    });

    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}

export const editBrandKitLogo = async (req:express.Request, res:express.Response) => {
    try {
        const brandId = req.params.id as string;
        const {logoUrl} = req.body;
        if(!brandId || !logoUrl ){
            return res.status(400).json({message: "Logo is required"});
        }
        const brand = await updateBrandKitLogo(brandId, logoUrl);
        if (!brand) {
            return res.status(404).json({message: "Brand kit logo not updated"});
        }
        return res.status(200).json({message: "Logo updated successfully", brand});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}


export const addBrandKitFontColor = async (req:express.Request, res:express.Response) => {
    try {
        const brandId = req.params.id as string;
        const {primaryFont, secondaryFont, primaryColor, secondaryColor} = req.body;
        if(!brandId ){
            return res.status(400).json({message: "Brand kit is required"});
        }
        const brand = await updateBrandKitFontColor(brandId, {primaryFont, secondaryFont, primaryColor, secondaryColor});
        if (!brand) {
            return res.status(404).json({message: "Brand kit not updated"});
        }
        return res.status(200).json({message: "Brand kit updated successfully", brand});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}

export const addBrandImage = async (req:express.Request, res:express.Response) => {
    try {
        const brandId = req.params.id as string;
        const {brandImgUrls} = req.body;
        if(!brandId){
            return res.status(400).json({message: "Brand image is required"});
        }
        const brand = await updateBrandImageById(brandId, brandImgUrls);
        if (!brand) {
            return res.status(404).json({message: "Brand image not updated"});
        }
        return res.status(200).json({message: "Brand image updated successfully", brand});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}