<template>
  <li role="treeitem" :aria-expanded="hasChildren ? isExpanded : undefined" class="relative">
    <!-- Member Card -->
    <div @click="toggleExpand" :class="[
      'group flex items-start gap-3 rounded-lg border p-3 transition-all duration-150',
      member.isHeir
        ? 'border-amber-300 bg-amber-50/60 shadow-sm'
        : 'border-stone-200 bg-white hover:border-stone-300',
      hasChildren ? 'cursor-pointer' : 'cursor-default'
    ]">
      <!-- Expand / Collapse Control -->
      <button type="button" :aria-label="isExpanded ? 'Collapse lineage' : 'Expand lineage'" :disabled="!hasChildren" :class="[
        'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs transition-colors',
        hasChildren
          ? 'border-stone-300 bg-stone-50 text-stone-700 group-hover:border-amber-400 group-hover:bg-amber-50'
          : 'border-transparent text-stone-300'
      ]">
        {{ hasChildren ? (isExpanded ? '−' : '+') : '•' }}
      </button>

      <!-- Crest / Monogram Avatar -->
      <div :class="[
        'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-serif text-sm font-semibold',
        member.isHeir
          ? 'border-amber-400 bg-amber-100 text-amber-900'
          : 'border-stone-300 bg-stone-100 text-stone-700'
      ]">
        {{ member.initials }}
      </div>

      <!-- Biographical Details -->
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-2">
          <h3 class="font-serif text-base font-bold text-stone-900">
            {{ member.name }}
          </h3>
          
          <span v-if="member.title" class="rounded-full border border-amber-200 bg-amber-100/80 px-2.5 py-0.5 text-xs font-medium text-amber-900">
            {{ member.title }}
          </span>

          <span v-if="member.isHeir" class="rounded bg-stone-800 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
            Heir
          </span>
        </div>

        <div class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500">
          <span v-if="member.years">{{ member.years }}</span>
          <span v-if="member.spouse">
            <span class="text-stone-400">m.</span> {{ member.spouse }}
          </span>
        </div>
      </div>
    </div>

    <!-- Descendants List with Vertical Lineage Line -->
    <ul v-if="hasChildren && isExpanded" role="group" class="ml-6 mt-2 space-y-2 border-l-2 border-amber-200/80 pl-5">
      <tree-child-node v-for="child in member.children" :key="child.id" :member="child" :level="level + 1" />
    </ul>
  </li>
</template>

<script setup>
const props = defineProps({
  member: {
    type: Object,
    required: true
  },
  level: {
    type: Number,
    default: 0
  }
})

// Expand the top two generations by default
const isExpanded = ref(props.level < 2)

const hasChildren = computed(() => {
  return Boolean(props.member.children && props.member.children.length > 0)
})

function toggleExpand() {
  if (hasChildren.value) {
    isExpanded.value = !isExpanded.value
  }
}
</script>
