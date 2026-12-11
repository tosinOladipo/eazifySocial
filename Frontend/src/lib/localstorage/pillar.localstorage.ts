import type { pillarInfoType } from "../types/pillarType";


export const pillarLocalStorage = (): pillarInfoType[] => {
  try {
    const data = localStorage.getItem('pillar');
    if (data === null) return [];
    return JSON.parse(data) as pillarInfoType[];
  } catch (e) {
    return [];
  }
};