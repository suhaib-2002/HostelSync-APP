/** Before both people accept, only the first name and last initial are shown. */
export function displayName(fullName: string, connected: boolean): string {
  if (connected) return fullName;
  const [first = '', ...rest] = fullName.trim().split(/\s+/);
  const last = rest[rest.length - 1];
  return last ? `${first} ${last.charAt(0)}.` : first;
}
