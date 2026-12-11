import type { BrandInfoType } from "./brandTtype";
import type { pillarInfoType } from "./pillarType";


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


export type calendarDetailType = {
  tone: string;
  month:string;
  year:number;
  frequency: number;
  static: number;
  reels: number;
  carousels: number; 
}


export type CopySettingsType = {
  headlineWordCount: number;
  bodyWordCount: number;
  captionWordCount: number;
};


export type generateCalendarType = {
    brandInfo: BrandInfoType;
    calendarInfo: calendarDetailType;
    copySettings: CopySettingsType;
    contentPillars: pillarInfoType[];
}