import express from 'express'
import { getUsers } from '../db/auth.schema'

export const getAllusers = async (req: express.Request, res: express.Response) => {
    try {
        const users = await getUsers();
        if (!users) {
            return res.status(404).json({message: "Users not found"});
        }
        return res.status(200).json({message: "Users fetched successfully", users});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}