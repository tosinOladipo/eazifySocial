import express from 'express';
import { addZernioIdToUser, users } from '../../db/auth.schema';
import { createZernioProfileService, getZernioProfileService } from '../../zernio/profile.service';



export const createZernioProfile = async (req:express.Request, res:express.Response) => {
    try {
        const {username} = req.body;
        console.log(username);
        const data = await createZernioProfileService(username as string);
        console.log(data.profile);
        return res.status(200).json({message: "Zernio profile created successfully", data: data.profile});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
  
};



export const getZernioProfile = async (req:express.Request, res:express.Response) => {
    try {
        const username = req.params.username as string;
        console.log(username);
        const data = await getZernioProfileService(username);
        console.log(data);
        return res.status(200).json({message: "Zernio profile retrieved successfully", zernioProfile: data});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
  
};