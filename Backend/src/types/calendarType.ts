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