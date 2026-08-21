<script lang="ts">
  import "./global.tailwind.css"
  import favicon from "$lib/assets/favicon.svg"
  import Header from "$lib/components/Header.svelte"
  import Sidebar from "$lib/components/Sidebar.svelte"
  import Footer from "$lib/components/Footer.svelte"
  import { cn } from "$lib/utils/cn"
  import { appState } from "$lib/state/global.svelte"

  let { children } = $props()
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<div
  class={cn(
    "master grid min-h-dvh grid-rows-[auto_1fr_auto] bg-bg transition-all",
    appState.sidebarOpen ? "grid-cols-[11rem_1fr]" : "grid-cols-[1.2rem_1fr]"
  )}
>
  <Header />
  <Sidebar />
  <main class="content min-w-0 rounded-l-xl bg-bg-secondary p-5 transition-all [grid-area:content]">
    {@render children()}
  </main>
  <Footer />
</div>
