import express from 'express'
import { getWorkspaceByUserId, createWorkspace, addBrandToWorkspace, assignOrDeleteBrandByUserId } from '../db/workspace.schema';

export const getUserWorkspaces = async (req: express.Request, res: express.Response) => {
    try {
        const userId = req.params.userId as string;
        const workspace = await getWorkspaceByUserId(userId);
        if (!workspace) {
            return res.status(404).json({message: "Workspace not found"});
        }
        return res.status(200).json({message: "Workspace brands fetched successfully", workspace});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}

export const registerUserWorkspace = async (req: express.Request, res: express.Response) => {
    try {
        const userId = req.params.userId as string;
        const { brands } = req.body;
        if(!userId || !brands){
            return res.status(400).json({message: "User id and brands are required"});
        }
        const workspace = await createWorkspace(userId, brands);
        if (!workspace) {
            return res.status(404).json({message: "Unable to create workspace"});
        }
        return res.status(200).json({message: "Workspace brands created successfully", workspace});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}


export const addToWorkspace = async (req: express.Request, res: express.Response) => {
    try {
        const userId = req.params.userId as string;
        const { brands } = req.body;
        if(!userId || !brands){
            return res.status(400).json({message: "User id and brands are required"});
        }
        const workspace = await addBrandToWorkspace(userId, brands);
        if (!workspace) {
            return res.status(404).json({message: "Unable to add brand to workspace"});
        }
        return res.status(200).json({message: "Brand added to workspace successfully", workspace});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}


export const DeleteBrandFromWorkspace = async (req: express.Request, res: express.Response) => {
    try {
        const assignedUserId = req.params.userId as string;

         if(!assignedUserId){
            return res.status(400).json({message: "User Id require"});
        }

        const existingWorkspace = await getWorkspaceByUserId(assignedUserId);
        const brands = existingWorkspace[0].brands;
        if (!brands) {
            return res.status(404).json({message: "Workspace not found"});
        }
        const updatedBrands = brands.filter((brand: any) => brand.userId === assignedUserId);
       
        const workspace = await assignOrDeleteBrandByUserId(assignedUserId, updatedBrands);
        if (!workspace) {
            return res.status(404).json({message: "Unable to assign or delete brand from workspace"});
        }
        return res.status(200).json({message: "Brand assigned or deleted from workspace successfully", workspace});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}