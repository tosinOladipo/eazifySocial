export type pillarInfoType = {
    pillarTitle: string;
  pillarObjective: string;
}

export type pillarContentType = {
  pillarContent: pillarInfoType[]
}


export type pillarType = {
    brandId: string;
    pillarInfo: pillarInfoType[];
}