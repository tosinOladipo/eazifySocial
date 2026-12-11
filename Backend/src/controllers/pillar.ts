import express from 'express'
import { createPillar, getPillarByBrandId, updatePillarByBrandId } from '../db/pillar.schema';

export const getUserPillarByBrandId = async (req: express.Request, res: express.Response) => {
    try {
        const brandId = req.params.brandId as string;
        const pillars = await getPillarByBrandId(brandId);
        if (!pillars) {
            return res.status(404).json({message: "Pillars not found"});
        }
        return res.status(200).json({message: "Pillars fetched successfully", pillars});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}

export const registerPillar = async (req: express.Request, res: express.Response) => {
    try {
        const brandId = req.params.brandId as string;
        const {pillarInfo} = req.body;
        if(!brandId || !pillarInfo){
            return res.status(400).json({message: "Brand id and pillar info are required"});
        }
        const pillar = await createPillar(brandId, pillarInfo);
        if (!pillar) {
            return res.status(404).json({message: "Pillar not created"});
        }
        return res.status(200).json({message: "Pillar created successfully", pillar});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}

export const updatePillar = async (req: express.Request, res: express.Response) => {
    try {
        const brandId = req.params.brandId as string;
        const {pillarInfo} = req.body;
        if(!brandId || !pillarInfo){
            return res.status(400).json({message: "Brand id and pillar info are required"});
        }
        const pillar = await updatePillarByBrandId(brandId, pillarInfo);
        if (!pillar) {
            return res.status(404).json({message: "Pillar not updated"});
        }
        return res.status(200).json({message: "Pillar updated successfully", pillar});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}