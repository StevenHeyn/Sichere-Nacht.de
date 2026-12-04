const key = 'sn-vp-invitation-v2';
const legacyKey = 'sn-vp-invite';
const valid = /^(vp_)?[a-f0-9]{64}$/;
export function currentInvitation(): string {
  try {
    const saved = sessionStorage.getItem(key) || '';
    if (valid.test(saved)) return saved;
    // Previously issued agency invitations still open the requested team.
    const previous = sessionStorage.getItem(legacyKey) || '';
    sessionStorage.removeItem(legacyKey);
    if (/^[a-f0-9]{64}$/.test(previous)) {
      sessionStorage.setItem(key, previous);
      return previous;
    }
  } catch { /* An application is possible without tab storage. */ }
  return '';
}
export function clearInvitation() {
  try {
    sessionStorage.removeItem(key);
    sessionStorage.removeItem(legacyKey);
  } catch { /* Storage is unavailable. */ }
}
export function saveInvitation(token: string): boolean {
  if (!valid.test(token)) return false;
  try {
    sessionStorage.setItem(key, token);
    return true;
  } catch { return false; }
}
