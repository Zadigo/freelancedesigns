<template>
  <section id="websites">
    <u-container>
      <div class="grid grid-col-1 md:grid-cols-4 gap-4 my-30">
        <u-card class="col-span-4 mb-10">
          <u-input v-model="search" placeholder="Search..." />
        </u-card>

        <motion-group :preset="VueUseMotions.Pop">
          <u-card v-for="link in searchedSortedLinks" :key="link.link">
            <nuxt-link :to="link.link" class="font-bold hover:underline transition-all ease-in-out">
              {{ link.name }}
            </nuxt-link>
          </u-card>
        </motion-group>
      </div>
    </u-container>
  </section>
</template>

<script lang="ts" setup>
const { data } = useAsyncData('links', () => $fetch('/api/links'), { default: () => []})
const sortedLinks = useSorted(data, (a, b) => a.name.localeCompare(b.name))

const search = ref<string>('')
const _search = refDebounced(search, 300)

const searchedSortedLinks = computed(() => {
  if (toValue(_search) === '') return toValue(sortedLinks)
  return sortedLinks.value.filter(link => link.name.toLocaleLowerCase().includes(toValue(_search).toLowerCase()))
})

useHead({
  title: 'Websites'
})
</script>
