<template>
  <component :is="el" />
</template>

<script lang="ts" setup>
type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

const { title='h1', trailing, leading, elementClass = 'text-5xl' } = defineProps<{
  title?: HeadingTag,
  leading: string
  trailing: string
  elementClass?: string
}>()


const el = () => h(
  title, 
  { 
    class: ['text-white font-bold leading-16', elementClass]
  }, 
  [
    leading, 
    h('br'), 
    h('span', { class: 'font-light' }, trailing)
  ]
)
</script>
