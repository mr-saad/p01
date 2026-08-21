<script>
  import Modal from "$lib/components/Modal.svelte"
  import Table from "$lib/components/Table.svelte"
  import Button from "$lib/components/ui/Button.svelte"
  import { vendors } from "$lib/data/vendors"

  let showNewModal = $state(false)
</script>

{#snippet actions()}
  <Button onclick={() => (showNewModal = true)}>+ New Vendor</Button>
{/snippet}

<Table data={vendors} title="Vendors" {actions} />
<Modal title="Add new vendor" open={showNewModal} onhide={() => (showNewModal = false)} />
