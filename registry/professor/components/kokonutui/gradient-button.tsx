/**
 * Adapted from Kokonut UI Gradient Button by Dorian Baffier (MIT).
 * https://kokonutui.com/docs/buttons/gradient-button
 * Keeps the gold surface, accent and hover light without a decorative rim.
 * Uses native link semantics and the site's gold palette. See reference/BUTTONS.md.
 */
import type { ComponentProps } from 'react';
import { cn } from '../../lib/utils';

export function GradientButton({
  className,
  children,
  ...props
}: ComponentProps<'a'>) {
  return (
    <a className={cn('layered-action gradient-action', className)} {...props}>
      <span className="gradient-action-surface" aria-hidden="true" />
      <span className="gradient-action-accent" aria-hidden="true" />
      <span className="gradient-action-light" aria-hidden="true" />
      <span className="layered-action-content">{children}</span>
    </a>
  );
}
