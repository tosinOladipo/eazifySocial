import { BrandInfoType } from "./brandType";


export type CalendarInfoType = {
  tone: string;
  month:string;
  year:number;
  frequency: number;
  static: number;
  reels: number;
  carousels: number;
};


export type CopySettingsType = {
  headlineWordCount: number;
  bodyWordCount: number;
  captionWordCount: number;
};


export type PillarType = {
  pillarTitle: string;
  pillarObjective: string;
};


export type CalendarRequestType = {
    brandInfo:BrandInfoType;
    calendarInfo:CalendarInfoType;
    copySettings: CopySettingsType;
    contentPillars: PillarType[];
}



export type carouselContentType = {
    carouselHeadline: string;
 carouselBodyText: string;
}

export type slideType = {
    slide: carouselContentType;
}

export type reelContentType = {
   visual: string
  textOnScreen: string
}

export type sceneType = {
    scene: reelContentType
}

export type calendarContentType = {
    id: string;
 date:string;
  day: string;
  contentFormat: string;
  contentPillar: string;
  headlineCopy: string;
  bodyText: string;
  carouselSlides: slideType[];
  reelScenes: sceneType[];
  caption: string; 
  callToAction: string;
  hashtags: string [];
  approved: boolean;
}