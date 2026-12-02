// A reply is opened in the shop team's own mail app, addressed to the
// shopper with the product name in the subject.
export function buildReplyMailto(to: string, subject: string, message: string): string {
  return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
