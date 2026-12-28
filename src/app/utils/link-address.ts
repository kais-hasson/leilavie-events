/**
 * The link for what someone typed: an email address, a phone number or a web address, with or
 * without https://. Null when it is none of those.
 */
export function linkAddress(typed: string): string | null {
  const text = typed.trim();
  if (/^(https?:\/\/|mailto:|tel:)\S+$/i.test(text)) {
    return text;
  }
  if (/^[^\s@/:]+@[^\s@/:]+\.[^\s@/:]+$/.test(text)) {
    return `mailto:${text}`;
  }
  if (/^\+?(?:[\s().-]*\d){7,15}$/.test(text)) {
    return `tel:${text.replace(/[^\d+]/g, '')}`;
  }
  return /^[\w-]+(\.[\w-]+)+([/?#:]\S*)?$/.test(text) ? `https://${text}` : null;
}
