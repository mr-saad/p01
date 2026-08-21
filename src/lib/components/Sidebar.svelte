<script lang="ts">
  import sidebar_items from "$lib/data/sidebar_items"
  import type { NavItem } from "$lib/types"
  import { cn } from "$lib/utils/cn"
  import { HugeiconsIcon } from "@hugeicons/svelte"
  import { appState } from "$lib/state/global.svelte"
</script>

{#snippet SidebarItem(item: NavItem)}
  <a
    href={item.route}
    class={cn(
      "flex items-center gap-1 rounded-xl px-3 py-2 transition *:shrink-0 hover:bg-bg-secondary focus-visible:bg-bg-secondary"
    )}><HugeiconsIcon size={20} icon={item.icon} />{item.title}</a
  >
{/snippet}

<nav class={cn("px-5 [grid-area:sidebar]")}>
  <ul class={cn("flex flex-col gap-3")}>
    {#each sidebar_items as item}
      {@render SidebarItem(item)}
    {/each}
  </ul>
</nav>
