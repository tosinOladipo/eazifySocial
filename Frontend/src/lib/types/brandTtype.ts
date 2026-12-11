export type BrandKitType = {
    logo?:string;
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
    id?:string;
    userId?:string;
    brandInfo?:BrandInfoType;
    brandKit?:BrandKitType;
    brandImgUrl?:string[];
    zernioId?:string;
}