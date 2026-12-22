<template>
  <section>
    <u-container>
      <u-button to="/" label="home" />
      <tree-base :items="data" />
    </u-container>
  </section>
</template>

<script lang="ts" setup>
const { data } = useAsyncData('family', () => $fetch('/api/tree'), { default: () => [] })
</script>
