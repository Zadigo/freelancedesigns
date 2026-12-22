<template>
  <section>
    <tree-base :items="data" />
  </section>
</template>

<script lang="ts" setup>
const { data } = useAsyncData('family', () => $fetch('/api/tree'), { default: () => [] })
</script>
