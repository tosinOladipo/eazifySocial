import express from 'express';
import { authentication, randomString } from '../helpers';
import { addZernioIdToUser, createUser, getUserByEmail, updateUserById } from '../db/auth.schema';
import { createZernioProfile } from './zernio/profile.zernio';
import Zernio from '@zernio/node';

export const signup = async(req:express.Request, res:express.Response) => {
    try {
        const {firstname, lastname, email, password} = req.body;
        if(!firstname || !lastname || !email || !password){
            return res.status(400).json({message: "All fields are required"});
        }
        const user = await getUserByEmail(email);
        console.log('user:',user)
        if(user.length > 0){
            return res.status(400).json({message: "User already exists"});
        }
        const salt = randomString();
        const hashedPassword = authentication(salt, password);
        
        const [account] = await createUser(firstname, lastname, email, {password:hashedPassword, salt}, false).returning();
        if(!account){
            return res.status(400).json({message: "User not created"});
        }
        
            return res.status(201).json({message: "User created successfully"});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}


export const login = async(req:express.Request, res:express.Response) => {
    try {
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({message: "All fields are required"});
        }
        const [user] = await getUserByEmail(email);
        if (!user || !user.authentication?.salt) {
            return res.status(400).json({ message: "User not found" });
        }

        const expectedHash = authentication(user.authentication.salt, password);
        if (user.authentication.password !== expectedHash) {
            return res.status(403).json({ message: "Invalid credentials" });
        }

        // After successful authentication, generate session token
        const salt = user.authentication.salt;
        const sessionToken = authentication(salt, randomString()); 

        // Update user in database with session token
        const updateResult = await updateUserById(user.id, user.firstname, user.lastname, user.email, { password: user.authentication.password, salt, sessionToken },user.verified);
        if (updateResult.rowCount === 0) {
            return res.status(500).json({ message: "Failed to update user session" });
        }

        res.cookie("EazifySocial", sessionToken, {
            domain: "localhost",
            httpOnly: true,
            maxAge: 86400000,
            sameSite: "lax",
            secure: false,
        });

        return res.status(200).json({message: "User logged in successfully", user: {id: user.id, email:user.email, firstname:user.firstname, lastname:user.lastname, verified:user.verified, zernioId: user.zernioId}});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}


export const logout = async(req:express.Request, res:express.Response) => {
    try{
        res.cookie('EazifySocial', '', {
            httpOnly: true,
            expires: new Date(0),
        });
        return res.status(200).json({ message: 'Logged out successfully' });
    }catch(error){
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
};


export const updateUserZernioProfile = async(req:express.Request, res:express.Response) => {
    try{
        const {userId, zernioId} = req.body;
        if(!userId || !zernioId){
            return res.status(400).json({message: "All fields are required"});
        }
        const updateResult = await addZernioIdToUser(userId, zernioId);
        if (!updateResult) {
            return res.status(500).json({ message: "Failed to update user" });
        }
        return res.status(200).json({message: "User updated successfully"});
    }catch(error){
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
};