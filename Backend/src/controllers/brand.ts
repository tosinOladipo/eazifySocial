import express from 'express'
import { createBrand, getBrandByUserId, updateBrandImageById, updateBrandInfoById, updateBrandKitById } from '../db/brand.schema';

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
    try {
        const userId = req.params.userId as string;
        const {brandName, description, targetAudience, productServices, industry, country, zernioId} = req.body;
        if(!userId || !brandName || !description || !industry ){
            return res.status(400).json({message: "Brand name and description are required"});
        }
        const brand = await createBrand(userId, {brandName, description, targetAudience, productServices, industry, country}, zernioId);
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
        const {brandName, description, targetAudience, productServices, industry} = req.body;
        if(!brandId){
            return res.status(400).json({message: "Brand name and description are required"});
        }
        const brand = await updateBrandInfoById(brandId, {brandName, description, targetAudience, productServices, industry});
        if (!brand) {
            return res.status(404).json({message: "Brand not updated"});
        }
        return res.status(200).json({message: "Brand updated successfully", brand});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}


export const addBrandKit = async (req:express.Request, res:express.Response) => {
    try {
        const brandId = req.params.id as string;
        const {logo, primaryFont, secondaryFont, primaryColor, secondaryColor} = req.body;
        if(!brandId ){
            return res.status(400).json({message: "Brand kit is required"});
        }
        const brand = await updateBrandKitById(brandId, {logo, primaryFont, secondaryFont, primaryColor, secondaryColor});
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