<script>
  import Modal from "$lib/components/Modal.svelte"
  import Table from "$lib/components/Table.svelte"
  import Button from "$lib/components/ui/Button.svelte"
  import { payments } from "$lib/data/payments"

  let showNewModal = $state(false)
</script>

{#snippet actions()}
  <Button onclick={() => (showNewModal = true)}>+ Record Payment</Button>
{/snippet}

<Table data={payments} title="Payments" {actions} />
<Modal title="Record new payment" open={showNewModal} onhide={() => (showNewModal = false)} />
