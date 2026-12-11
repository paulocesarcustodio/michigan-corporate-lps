import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ComponentType, HTMLAttributes, ReactElement, ReactNode } from 'react';

export interface NavbarProps {
  brand?: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
  homeHref?: string;
  homeLabel?: string;
}
export function Navbar(props: NavbarProps): ReactElement;

export type FooterSocialLink = readonly [label: string, icon: string, href: string];
export interface FooterProps {
  partnerGroups?: ReadonlyArray<{ id: string; name: string; links: ReadonlyArray<FooterSocialLink> }>;
  brand?: ReactNode;
  iconBase?: string;
  contactHref?: string;
}
export function MichiganFooter(props?: FooterProps): ReactElement;

export type ActionProps =
  | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
  | (ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined });
export function Action(props: ActionProps): ReactElement;
export function Divider(props: { orientation?: 'horizontal' | 'vertical'; tone?: 'light' | 'dark' }): ReactElement;
export function ClosingSurface(props: HTMLAttributes<HTMLDivElement>): ReactElement;

export interface ClientLogo {
  name: string;
  src: string;
  width: number;
  height: number;
}
export function ClientLogos(props: { items: readonly ClientLogo[]; title?: ReactNode; label?: string }): ReactElement;

export interface Testimonial {
  id: string;
  title: string;
  poster: string;
  src?: string;
  description?: string;
  company?: string;
  duration?: string;
  width?: number;
  height?: number;
  position?: string;
  modalPosition?: string;
  aspectRatio?: number;
  autoPlay?: boolean;
  preview?: boolean;
  captions?: ReadonlyArray<{ src: string; srcLang: string; label: string; default?: boolean }>;
}
export interface TestimonialGalleryProps<T extends Testimonial> {
  items: T[];
  onOpen: (item: T) => void;
  modalOpen: boolean;
}
export function VideoTestimonials<T extends Testimonial>(props: {
  items: T[];
  gallery: ComponentType<TestimonialGalleryProps<T>>;
  title?: ReactNode;
  eyebrow?: string;
  description?: ReactNode;
}): ReactElement;
export function VideoTestimonialModal(props: { item: Testimonial | null; onClose: () => void }): ReactElement | null;
export { ThreeCsDiagram, threeCsChoices } from './three-cs.js';
export type { ThreeCsChoice } from './three-cs.js';
export { useLenis } from 'lenis/react';
export function SmoothScroll(props: { children: ReactNode }): ReactElement;
export function StageTransition(props: {
  stageKey: string | number;
  direction?: 'forward' | 'back';
  onEnter?: (panel: HTMLDivElement) => void;
  children: ReactNode;
}): ReactElement;
export function SectionReveal(props: { children: ReactNode; className?: string; delay?: number }): ReactElement;
