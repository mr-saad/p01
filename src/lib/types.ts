import type { IconSvgElement } from "@hugeicons/svelte";
import type { Snippet } from "svelte";
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from "svelte/elements";

export type NavItem = {
	icon: IconSvgElement
	title: string
	route: string
}

type ButtonAsButton = HTMLButtonAttributes & {
	href?: never
};
type ButtonAsAnchor = HTMLAnchorAttributes & {
	href: string
};
export type ButtonProps = (ButtonAsButton | ButtonAsAnchor) & {
	variant?: "primary" | "secondary" | "ghost"
};