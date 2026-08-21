<script>
  import Modal from "$lib/components/Modal.svelte"
  import Table from "$lib/components/Table.svelte"
  import Button from "$lib/components/ui/Button.svelte"
  import { sales } from "$lib/data/sales"

  let showNewModal = $state(false)
</script>

{#snippet actions()}
  <Button onclick={() => (showNewModal = true)}>+ New Invoice</Button>
{/snippet}

<Table data={sales} title="Sales" description="Comprehensive sales data table" {actions} />
<Modal
  onhide={() => (showNewModal = false)}
  open={showNewModal}
  title="Create New Invoice"
  description="comprehensive fields"
/>
