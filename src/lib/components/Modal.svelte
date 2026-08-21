<script lang="ts">
  import type { Snippet } from "svelte"
  import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
  } from "./ui/dialog"

  type ModalProps = {
    open: boolean
    onhide: () => void
    title?: string
    description?: string
    content?: Snippet
    actions?: Snippet
  }

  let { open, onhide, title, content, description, actions }: ModalProps = $props()
</script>

<Dialog bind:open onOpenChange={onhide}>
  <DialogContent class="bg-bg">
    <DialogHeader>
      <DialogTitle class="text-white">{title}</DialogTitle>
      <DialogDescription class="text-accent">
        {description}
      </DialogDescription>
    </DialogHeader>
    {@render content?.()}
    <DialogFooter>{@render actions?.()}</DialogFooter>
  </DialogContent>
</Dialog>
