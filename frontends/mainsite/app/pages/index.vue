<template>
  <section id="websites" class="transition-all ease-in-out duration-100">
    <u-container>
      <div class="grid grid-col-1 md:grid-cols-4 gap-4 my-30">
        <u-card class="col-span-4 mb-10">
          <u-input v-model="search" placeholder="Search..." />
        </u-card>

        <motion-group :preset="VueUseMotions.Pop">
          <u-card v-for="link in searchedSortedLinks" :key="link.link" class="group">
            <nuxt-link :to="link.link" class="font-bold hover:underline underline-offset-4 transition-all ease-in-out flex items-center space-x-2">
              <span>{{ link.name }}</span> <icon name="lucide:external-link" class="hidden group-hover:block group-hover:animate-bounce transition-all ease-in-out duration-300" />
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

onMounted(() => { document.body.classList.add('bg-blue-100') })
onUnmounted(() => { document.body.classList.remove('bg-blue-100') })

useHead({
  title: 'Websites'
})
</script>
