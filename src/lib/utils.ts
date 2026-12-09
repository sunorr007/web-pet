import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** 拼接 public/ 下的资源路径，兼容部署在子路径（如 GitHub Pages 的 /web-pet/） */
export function asset(path: string) {
  return import.meta.env.BASE_URL + path
}
