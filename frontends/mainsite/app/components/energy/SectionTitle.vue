<template>
  <section class="grid grid-cols-12 p-20 rounded-2xl gap-10">
    <div class="col-span-8 space-y-8">
      <div class="uppercase flex items-center font-light text-sm gap-2">
        <icon name="lucide:circle" />
        <slot name="intro" />
      </div>

      <h2 class="font-bold text-3xl uppercase">
        <slot name="title" />
      </h2>
    </div>

    <div class="col-span-4 flex items-center">
      <div class="space-y-8">
        <p class="font-light">
          <slot name="smallIntro" />
        </p>

        <div v-if="cta" class="flex justify-start">
          <u-button to="/" label="See recent projects" class="rounded-full" size="xl" />
        </div>
      </div>
    </div>

    <slot name="body">
      <div class="col-span-12">
        <slot />
      </div>
    </slot>
  </section>
</template>

<script lang="ts" setup>
const { cta = true } = defineProps<{
  cta?: boolean
}>()
</script>
