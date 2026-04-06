/**
 * Custom hook to generate pagination display numbers with ellipsis
 * @param totalPages - Total number of pages
 * @param currentPage - Current active page
 * @param maxVisiblePages - Maximum number of visible page buttons (default: 5)
 * @returns Array of page numbers and ellipsis markers
 */
export const usePaginationDisplay = (
  totalPages: number,
  currentPage: number,
  maxVisiblePages: number = 5
): (number | '...')[] => {
  return generatePaginationDisplay(totalPages, currentPage, maxVisiblePages);
};

/**
 * Function to generate pagination display numbers with ellipsis
 * @param totalPages - Total number of pages
 * @param currentPage - Current active page
 * @param maxVisiblePages - Maximum number of visible page buttons (default: 5)
 * @returns Array of page numbers and ellipsis markers
 */
export const generatePaginationDisplay = (
  totalPages: number,
  currentPage: number,
  maxVisiblePages: number = 5
): (number | '...')[] => {
  // Handle edge cases
  if (totalPages <= 1) return [];
  if (maxVisiblePages < 5) maxVisiblePages = 5; // Minimum 5 for proper display

  // For small number of pages, show all
  if (totalPages <= maxVisiblePages) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | '...')[] = [];
  
  // Always show first page
  pages.push(1);
  
  // Calculate how many pages to show on each side of current page
  const sidePages = Math.floor((maxVisiblePages - 3) / 2);
  
  // Calculate start and end of visible range around current page
  let start = Math.max(2, currentPage - sidePages);
  let end = Math.min(totalPages - 1, currentPage + sidePages);
  
  // Adjust if we're near the beginning or end
  if (currentPage <= sidePages + 2) {
    end = maxVisiblePages - 1;
  }
  if (currentPage >= totalPages - sidePages - 1) {
    start = totalPages - maxVisiblePages + 2;
  }
  
  // Add ellipsis if needed before visible range
  if (start > 2) {
    pages.push('...');
  }
  
  // Add visible page range
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  
  // Add ellipsis if needed after visible range
  if (end < totalPages - 1) {
    pages.push('...');
  }
  
  // Always show last page
  if (totalPages > 1) {
    pages.push(totalPages);
  }
  
  return pages;
};