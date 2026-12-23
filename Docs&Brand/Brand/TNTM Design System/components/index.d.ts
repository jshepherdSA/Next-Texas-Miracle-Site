import * as React from "react";
export type IconName = "arrow-right" | "bank" | "calendar-blank" | "check" | "dna" | "envelope-simple" | "file-text" | "flask" | "hand-heart" | "heartbeat" | "house" | "list" | "map-pin" | "megaphone" | "microscope" | "pill" | "plant" | "syringe" | "users-three" | "warning-circle" | "x";
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: "primary" | "secondary" | "text"; icon?: IconName; href?: string }
export interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> { label: string; hint?: string; error?: string }
export interface LinkItem { label: string; href: string; current?: boolean }
export interface SiteHeaderProps { logo?: string; logoNight?: string; homeHref?: string; links: LinkItem[]; action?: LinkItem; className?: string }
export interface HeroProps { title: string; lead?: string; media?: React.ReactNode; children?: React.ReactNode; className?: string }
export interface PathEnd { title: string; text: string; image?: string; alt?: string; icon?: IconName }
export interface DiscoveryPathProps { from: PathEnd; to: PathEnd; className?: string }
export interface HornLineProps { className?: string }
export interface StoryCardProps { title: string; href: string; text?: string; tag?: string; media?: React.ReactNode; className?: string }
export interface FigureProps { value: string; source?: string; children: React.ReactNode; className?: string }
export interface TakeActionProps { title: string; text?: string; submitLabel?: string; privacy?: string; onSubmit?: React.FormEventHandler<HTMLFormElement>; children: React.ReactNode; className?: string }
export interface SiteFooterProps { logo?: string; columns: { title: string; links: LinkItem[] }[]; legal?: React.ReactNode; className?: string }
export interface MarkProps { tone?: "auto" | "navy" | "white"; width?: number; label?: string; className?: string }
export interface IconProps { name: IconName; size?: number; label?: string; className?: string }
export const Button: React.FC<ButtonProps>;
export const Field: React.FC<FieldProps>;
export const SiteHeader: React.FC<SiteHeaderProps>;
export const Hero: React.FC<HeroProps>;
export const DiscoveryPath: React.FC<DiscoveryPathProps>;
export const HornLine: React.FC<HornLineProps>;
export const StoryCard: React.FC<StoryCardProps>;
export const Figure: React.FC<FigureProps>;
export const TakeAction: React.FC<TakeActionProps>;
export const SiteFooter: React.FC<SiteFooterProps>;
export const Mark: React.FC<MarkProps>;
export const Icon: React.FC<IconProps>;
