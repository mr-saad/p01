<script lang="ts">
  import { cn } from "$lib/utils/cn"
  import type { Snippet } from "svelte"
  import type { HTMLTableAttributes } from "svelte/elements"

  type TableProps = HTMLTableAttributes & {
    data: object[]
    title: string
    description?: string
    actions?: Snippet
    class?: string
    tableClass?: string
    thClass?: string
    tdClass?: string
  }

  const {
    data,
    title,
    description,
    actions,
    class: className,
    tableClass,
    tdClass,
    thClass,
    ...props
  }: TableProps = $props()
  const keys = $derived(Object.keys(data[0]))
</script>

<div class="flex items-center justify-between gap-2">
  <div>
    <h2 class="text-3xl">{title}</h2>
    <p class="text-accent">{description}</p>
  </div>
  <div>{@render actions?.()}</div>
</div>
{#if data.length > 0}
  <div class={cn("mt-3 max-w-full overflow-x-auto rounded-xl border border-accent/20", className)}>
    <table {...props} class={cn("w-full text-nowrap")}>
      <thead>
        <tr>
          {#each keys as key}
            <th class={cn("p-2 font-normal text-accent capitalize", thClass)}>{key}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each data as record}
          <tr>
            {#each Object.values(record) as v}
              <td class={cn("p-2 text-ellipsis", tdClass)}>{v}</td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
{:else}
  <p class="text-xl text-accent">No records yet.</p>
{/if}
