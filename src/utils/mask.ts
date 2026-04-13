export function maskToken(value: string): string {
  if (!value) return value;
  return value.replace(/[A-Za-z0-9_-]{20,}/g, (match) => {
    if (match.length <= 6) return '*'.repeat(match.length);
    return `${match.slice(0, 3)}***${match.slice(-3)}`;
  });
}
