<script>
  import Modal from "$lib/components/Modal.svelte"
  import Table from "$lib/components/Table.svelte"
  import Button from "$lib/components/ui/Button.svelte"
  import { inventory } from "$lib/data/inventory"

  let showNewModal = $state(false)
</script>

{#snippet actions()}
  <Button onclick={() => (showNewModal = true)}>+ New Product</Button>
{/snippet}

<Table data={inventory} title="Inventory" {actions} />
<Modal title="Add new product" open={showNewModal} onhide={() => (showNewModal = false)} />
