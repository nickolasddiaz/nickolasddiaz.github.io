import { resolve } from '$app/paths';

export default function resolveHref(href: string): string {
  if (/^(?:[a-z+]+:)?\/\//i.test(href) || /^[a-z+]+:/i.test(href)) {
    return href;
  }

  return resolve(href as any);
}
