import type { ZernioProfileType } from "../types/zernio.type";


export const zernioLocalStorage = (): ZernioProfileType | undefined => {
  try {
    const data = localStorage.getItem('zernio');
    if (data === null) return undefined;
    return JSON.parse(data) as ZernioProfileType;
  } catch (e) {
    return undefined;
  }
};