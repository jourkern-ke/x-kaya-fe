import { twMerge } from 'tailwind-merge'
import { cx, CxOptions } from 'class-variance-authority'

export function cn(...inputs: CxOptions) {
    return twMerge(cx(inputs))
  }

export const formatDateTime = (dateTimeString: string): string => {
    try {
        // Handle the specific format "2025-10-23 03:12:34.696225 +0000 UTC" that Safari struggles with
        let date: Date;
        
        if (dateTimeString.includes('UTC')) {
            // Parse the custom format: "2025-10-23 03:12:34.696225 +0000 UTC"
            const parts = dateTimeString.split(' ');
            if (parts.length >= 3) {
                const datePart = parts[0]; // "2025-10-23"
                const timePart = parts[1]; // "03:12:34.696225"
                // Create an ISO string that Safari can parse
                const isoString = `${datePart}T${timePart.split('.')[0]}Z`;
                date = new Date(isoString);
            } else {
                date = new Date(dateTimeString);
            }
        } else {
            date = new Date(dateTimeString);
        }
        
        // Check if date is valid
        if (isNaN(date.getTime())) {
            throw new Error('Invalid date');
        }
        
        // Get hours and minutes for time part
        const hours = date.getHours();
        const minutes = date.getMinutes();
        
        // Get date components for date part
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        
        // Format time as H:MM and date as DD/MM/YYYY
        const timeString = `${hours}:${minutes.toString().padStart(2, '0')}`;
        const dateString = `${day}/${month}/${year}`;
        
        return `${timeString} ${dateString}`;
    } catch (error) {
        console.error('Error formatting date:', error);
        return dateTimeString; // Return original if parsing fails
    }
};

export const formatBigNumber = (num: number): string => {
    if (num < 1000) {
        return num.toString();
    }
    
    const units = [
        { value: 1e9, suffix: 'B' },  // Billion
        { value: 1e6, suffix: 'M' },  // Million
        { value: 1e3, suffix: 'K' }   // Thousand
    ];
    
    for (const unit of units) {
        if (num >= unit.value) {
            const formatted = num / unit.value;
            
            if (formatted % 1 === 0) {
                return `${formatted}${unit.suffix}`;
            }
            
            const decimalFormatted = formatted.toFixed(1).replace('.', ',');
            return `${decimalFormatted}${unit.suffix}`;
        }
    }
    
    return num.toString();
};

export const LANGS = [
  { code: 'en', label: 'English', flag: 'https://cdn-du.testingsystem.xyz/asset/flags/uk.png' },
  { code: 'indo', label: 'Indo', flag: 'https://cdn-du.testingsystem.xyz/asset/flags/indo.png' },
];


