import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { isSafari } from 'react-device-detect';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Pre-open a blank tab synchronously within user click context.
 * Only needed for Safari which blocks window.open() inside async callbacks.
 * Returns null on non-Safari browsers (they don't need pre-opening).
 */
export const preOpenTab = (): Window | null => {
  if (!isSafari) return null;
  return window.open('about:blank', '_blank');
};

/**
 * Navigate a pre-opened tab to the given URL, or open a new tab if not pre-opened.
 */
export const navigateTab = (tab: Window | null, url: string): void => {
  if (tab && !tab.closed) {
    tab.location.href = url;
  } else {
    openInNewTab(url);
  }
};

/**
 * Close a pre-opened tab (e.g. on error).
 */
export const closeTab = (tab: Window | null): void => {
  if (tab && !tab.closed) {
    tab.close();
  }
};

export const openInNewTab = (url: string): void => {
  window.open(url, '_blank');
};

/**
 * Shortens a string by truncating it and adding ellipsis in the middle
 * @param str The string to shorten
 * @param maxLength The maximum length of the shortened string (default: 10)
 * @param ellipsis The ellipsis string to use (default: '...')
 * @returns The shortened string in format "abc...12as"
 */
export function shortenString(
  str: string,
  maxLength: number = 10,
  ellipsis: string = '...',
): string {
  // If the string is shorter than or equal to maxLength, return it as is
  if (str.length <= maxLength) {
    return str;
  }

  // If maxLength is too small to accommodate the ellipsis, return just the ellipsis
  if (maxLength <= ellipsis.length) {
    return ellipsis;
  }

  // Calculate the length of characters on each side of the ellipsis
  const sideLength = Math.floor((maxLength - ellipsis.length) / 2);
  const leftLength = sideLength;
  const rightLength = maxLength - ellipsis.length - leftLength;

  // Extract the left and right parts of the string
  const leftPart = str.substring(0, leftLength);
  const rightPart = str.substring(str.length - rightLength);

  return leftPart + ellipsis + rightPart;
}
