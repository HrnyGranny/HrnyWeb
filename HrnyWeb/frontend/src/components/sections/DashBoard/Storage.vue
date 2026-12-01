<script setup>
import Card from "@/components/ui/Card.vue"
</script>

<template>
  <Card
    class="dashboard__storage"
    title="Storage"
    chip="APPLICATION"
  >
    <p>Your files and saved data will appear here.</p>
  </Card>
</template>

<style scoped>
.dashboard__storage {
  max-width: none;
  min-height: 180px;
}
</style>
