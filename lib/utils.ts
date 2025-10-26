
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// A common utility in React projects to merge Tailwind classes conditionally.
// Since we can't import libraries, we'll make a simplified version.
export function cn(...inputs: ClassValue[]): string {
    // This is a simplified stand-in. In a real project, you'd use clsx and twMerge.
    return inputs.filter(Boolean).join(' ');
}
