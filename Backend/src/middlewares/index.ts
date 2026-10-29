import express from 'express'
import {get , merge} from 'lodash'
import { getUserBySessionToken } from '../db/auth.schema'



export const isAuthenticated = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    try {
        const sessionToken = req.cookies['EazifySocial'];
        if (!sessionToken) {
            return res.status(401).json({message: "Unauthorized"});
        }
        const user = await getUserBySessionToken(sessionToken);
        if (!user) {
            return res.status(401).json({message: "Unauthorized"});
        }
        merge(req, {identity: user});
        next();
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}