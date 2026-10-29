import express from 'express'
import brandInfoLangchain from '../../langchain/brandInfo/brandInfo.langchain';


// this is the function that will be called when the user wants to generate a brand information
export const generateBrandInfo = async (req: express.Request, res: express.Response) => {
    try {
        const website = req.body as string;
       const brandInfo = await brandInfoLangchain(website)
        return res.status(200).json({message: "Brand generated successfully", brandInfo});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }

}