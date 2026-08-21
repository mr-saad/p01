<script>
  import { HugeiconsIcon } from "@hugeicons/svelte"
  import Button from "./ui/Button.svelte"
  import LayoutLeftIcon from "@hugeicons/core-free-icons/LayoutLeftIcon"
  import { appState } from "$lib/state/global.svelte"

  const toggleSidebar = () => (appState.sidebarOpen = !appState.sidebarOpen)
</script>

<header class="flex items-center justify-between gap-2 p-5 [grid-area:navbar]">
  <div class="flex items-center gap-4">
    <h1 class="text-xl font-black">REVATIX</h1>
    <Button title="Toggle Sidebar" variant="ghost" onclick={toggleSidebar}
      ><HugeiconsIcon size={20} icon={LayoutLeftIcon} /></Button
    >
  </div>
  <div
    title="Saad Khatri"
    class="flex h-9 w-9 items-center justify-center rounded-full bg-bg-secondary font-bold"
  >
    S
  </div>
</header>
