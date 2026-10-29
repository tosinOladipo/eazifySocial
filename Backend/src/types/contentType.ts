

export type carouselSlideType = {
  carouselHeadline: string;
  carouselBodyText: string;
};

export type reelSceneType = {
  visual: string;
  textOnScreen: string;
};


export type calendarContentType = {
  id: string;
  date: string;
  day: string;
  contentFormat: string;
  contentPillar: string;
  headlineCopy: string;
  bodyText: string;
  carouselSlides: carouselSlideType[];
  reelScenes: reelSceneType[];
  caption: string;
  callToAction: string;
  hashtags: string;
  approved: boolean;
};


export type promptMessageType = {
  message: string;
}

