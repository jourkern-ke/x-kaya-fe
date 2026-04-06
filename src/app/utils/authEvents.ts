export const AUTH_LOGOUT_EVENT = 'auth:logout';

export const emitAuthLogout = (reason?: string) => {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(AUTH_LOGOUT_EVENT, { detail: { reason } })
  );
};
