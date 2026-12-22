<template>
  <div class="mx-auto max-w-3xl rounded-xl border border-stone-200 bg-stone-50/70 p-6 shadow-sm">
    <!-- House Header -->
    <div class="mb-6 border-b border-stone-200 pb-4">
      <p class="text-xs font-semibold uppercase tracking-widest text-amber-800">
        Lineage & Succession
      </p>
      <!-- <h2 class="mt-1 font-serif text-2xl font-bold text-stone-900">
        {{ houseName }}
      </h2>
      <p v-if="motto" class="mt-1 font-serif text-sm italic text-stone-500">
        “{{ motto }}”
      </p> -->
    </div>

    <!-- Lineage Tree -->
    <ul role="tree" class="space-y-3">
      <tree-child-node v-for="rootMember in items" :key="rootMember.id" :member="rootMember" />
    </ul>
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  items: MainTree[]
}>()
</script>
