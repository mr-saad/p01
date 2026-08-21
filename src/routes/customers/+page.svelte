<script>
  import Modal from "$lib/components/Modal.svelte"
  import Table from "$lib/components/Table.svelte"
  import Button from "$lib/components/ui/Button.svelte"
  import { customers } from "$lib/data/customers"

  let showNewModal = $state(false)
</script>

{#snippet actions()}
  <Button onclick={() => (showNewModal = true)}>+ New Customer</Button>
{/snippet}

<Table data={customers} title="Customers" {actions} />
<Modal title="Add new customer" open={showNewModal} onhide={() => (showNewModal = false)} />
