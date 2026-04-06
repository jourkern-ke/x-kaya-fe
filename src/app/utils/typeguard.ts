export function isErrorResponse(obj: any): obj is { error: string } {
  return obj && typeof obj === 'object' && typeof obj.error === 'string';
} 