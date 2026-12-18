/** True for absolute http(s) or protocol-relative URLs; false for site paths like `/repplier`. */
export function isExternalUrl(href: string): boolean {
  return /^(https?:)?\/\//.test(href);
}
