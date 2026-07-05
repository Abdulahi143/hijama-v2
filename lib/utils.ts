import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const BOKADIREKT_URL = "https://www.bokadirekt.se/places/hijama-massage-47704"
