import type { BrandType } from "../types/brandTtype";


export const brandLocalStorage = (): BrandType | undefined => {
  try {
    const data = localStorage.getItem('brand');
    if (data === null) return undefined;
    return JSON.parse(data) as BrandType;
  } catch (e) {
    return undefined;
  }
};