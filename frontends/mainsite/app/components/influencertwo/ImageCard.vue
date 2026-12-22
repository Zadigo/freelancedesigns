<template>
  <article>
    <div class="overflow-hidden rounded-2xl">
      <motion :preset="VueUseMotions.FadeVisibleOnce">
        <nuxt-img src="/back/infl3.jpg" :class="{'h-90': size === 'md', 'h-130': size === 'lg' }" class="aspect-square object-cover w-full transition-all ease-linear duration-200 hover:scale-110 hover:-rotate-2" />
      </motion>
    </div>
    
    <slot>
      <p class="font-bold mt-5 mb-3">
        <slot name="title" />
      </p>
      <p class="text-sm">
        <slot name="description" />
      </p>
    </slot>
  </article>
</template>

<script setup lang="ts">
const { size = 'md' } = defineProps<{
  size?: 'md' | 'lg'
}>()
</script>
