import express from 'express'
import pillarLangchain from '../../langchain/pillars/pillar.langchain';
import { BrandInfoType } from '../../types/brandType';


// this is the function that will be called when the user wants to generate a brand information
export const generatePillars = async (req: express.Request, res: express.Response) => {
    try {
        const brandInfo = req.body as BrandInfoType;
       const pillars = await pillarLangchain(brandInfo)
       console.log(pillars)
        return res.status(200).json({message: "Pillars generated successfully", result: pillars.result.pillars});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }

}