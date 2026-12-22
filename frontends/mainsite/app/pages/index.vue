<template>
  <section id="websites">
    <u-container>
      <div class="grid grid-col-1 md:grid-cols-4 gap-4 my-30">
        <motion-group :preset="VueUseMotions.Pop">
          <u-card v-for="link in links" :key="link.link">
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
type WebsiteLink = {
  name: string
  link: string
}
const links: WebsiteLink[] = [

  { name: 'Architecture', link: '/architecture-1' },
  { name: 'Artist', link: '/artist-1' },
  { name: 'Designer', link: '/designer-1' },
  { name: 'Influence', link: '/influence-1' },
  { name: 'Tree Design', link: '/tree-design' }
]
</script>
