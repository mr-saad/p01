<script lang="ts">
  import type { ButtonProps } from "$lib/types"
  import { cn } from "$lib/utils/cn"
  import { cva } from "class-variance-authority"
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from "svelte/elements"

  export const btnVariants = cva(
    "px-2 cursor-pointer py-1 rounded-md inline-flex items-center transition ease focus-visible:ring-accent ring-offset-1 focus-visible:outline-none focus-visible:ring-1",
    {
      variants: {
        variant: {
          primary: "bg-white text-bg hover:bg-white/90 focus-visible:bg-white/90",
          secondary:
            "bg-bg-secondary text-white hover:bg-bg-secondary/80 focus-visible:bg-bg-secondary/80",
          ghost: "hover:bg-bg-secondary focus-visible:bg-bg-secondary text-white"
        }
      },
      defaultVariants: {
        variant: "primary"
      }
    }
  )

  const { variant, href, class: className, children, ...props }: ButtonProps = $props()
  const anchorProps = $derived(href && (props as HTMLAnchorAttributes))
  const buttonProps = $derived(!href && (props as HTMLButtonAttributes))
</script>

{#if href}
  <a {...anchorProps} {href} class={cn(btnVariants({ variant }), className)}
    >{@render children?.()}</a
  >
{:else}
  <button {...buttonProps} class={cn(btnVariants({ variant }), className)}
    >{@render children?.()}</button
  >
{/if}
