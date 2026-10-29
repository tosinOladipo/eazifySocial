import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


export function getPercentageDifference(a: number, b: number) {
  if (a === 0) return b === 0 ? 0 : null;
  return ((a - b) / Math.abs(a)) * 100;
}


export function getPostTypeColor(postType: string) {
    switch (postType) {
        case "image":
            return "bg-green-100 text-green-700";
        case "carousel":
            return "bg-red-100 text-red-700";
        case "Reel":
            return "bg-blue-100 text-blue-700";
        default:
            return "bg-gray-100 text-gray-700";
    }
}


export function getCurrentWeek() {
  const today = new Date();

  // Get Monday of the current week
  const monday = new Date(today);
  const day = today.getDay(); // Sunday = 0, Monday = 1

  const diff = day === 0 ? -6 : 1 - day;
  monday.setDate(today.getDate() + diff);

  // Generate the 7 days of the week
  const week = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);

    week.push({
      day: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      date: date.getDate(),
      fullDate: date.toISOString().split("T")[0],
      isToday: date.toDateString() === today.toDateString(),
    });
  }

  return week;
}



