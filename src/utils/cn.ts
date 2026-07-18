/**
 * Utility to join class names conditionally.
 * Keeps component code clean without needing clsx/classnames as a dependency.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
