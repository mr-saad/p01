<script>
  import Modal from "$lib/components/Modal.svelte"
  import Table from "$lib/components/Table.svelte"
  import Button from "$lib/components/ui/Button.svelte"
  import { purchases } from "$lib/data/purchases"

  let showNewModal = $state(false)
</script>

{#snippet actions()}
  <Button onclick={() => (showNewModal = true)}>+ New Bill</Button>
{/snippet}

<Table data={purchases} title="Purchases" {actions} />
<Modal title="Add new Purchase bill" open={showNewModal} onhide={() => (showNewModal = false)} />
