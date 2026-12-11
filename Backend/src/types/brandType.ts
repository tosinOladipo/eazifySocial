

export type BrandKitType = {
    logo?:string;
    primaryFont?:string;
    secondaryFont?:string;
    primaryColor?:string;
    secondaryColor?:string;
}

export type BrandKitFontColorType = {
    primaryFont?:string;
    secondaryFont?:string;
    primaryColor?:string;
    secondaryColor?:string;
}

export type BrandInfoType = {
    brandName: string;
    website?: string;
    description?: string;
    targetAudience?: string;
    productServices?: string;
    industry?: string;
    country?:string;
}

export type BrandType = {
    brandId?:string;
    userId?:string;
    brandName: string;
    brandInfo:BrandInfoType;
    brandKit:BrandKitType;
    brandImgUrls?:string[];
    zernioId?:string;
}
    


