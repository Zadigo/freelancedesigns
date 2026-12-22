<template>
  <section>
    <header class="w-full h-screen relative text-white">
      <nav class="p-5 flex justify-between items-center">
        <u-button variant="link" color="neutral" size="xl" icon="lucide:text-align-justify" />
        <p class="text-2xl font-bold uppercase text-center">Maison</p>
        <u-button label="Book your appointment" variant="solid" class="rounded-full" size="xl">
          <template #trailing>
            <icon name="lucide:calendar" />
          </template>
        </u-button>
      </nav>

      <div class="absolute bottom-5 left-5 p-2">
        <div class="flex flex-between">
          <h1 class="text-[200px] uppercase font-bold">
            Lumière
          </h1>
          <p class="text-sm">Some simple text</p>
        </div>

        <ul class="inline-flex w-full items-center">
          <li v-for="i in 4" :key="i" class="mr-2">
            Item 1
          </li>
        </ul>
      </div>
    </header>

    <influencertwo-two-title-grid>
      <template #title>
        <!-- What would you like <br /> <span class="font-light">to feel better about</span> -->
        <influencertwo-broken-title leading="What would you like" trailing="to feel better about" /> 
      </template>

      <template #description>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam nobis sed laudantium minima.
      </template>
      
      <div class="grid grid-cols-4 gap-4 w-fulls">
        <motion-group :preset="VueUseMotions.FadeVisibleOnce">
          <influencertwo-image-card v-for="i in 4" :key="i">
            <template #title>
              Acne & Breakouts
            </template>
  
            <template #description>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam nobis sed laudantium minima.
            </template>
          </influencertwo-image-card>
        </motion-group>
  
        <div class="col-span-4 py-5">
          <div class="flex flex-col justify-center items-center gap-2">
            <div class="space-x-2">
              <u-button variant="soft" color="neutral" icon="lucide:arrow-left" />
              <u-button variant="soft" color="neutral" icon="lucide:arrow-right" />
            </div>
            <u-button class="rounded-full mt-5" variant="soft" color="neutral" size="xl" label="Discover more">
              <template #trailing>
                <icon name="lucide:arrow-up-right" />
              </template>
            </u-button>
          </div>
        </div>
      </div>
    </influencertwo-two-title-grid>

    <!-- Six -->
    <influencertwo-six-grid>
      <template #title>
        <influencertwo-broken-title leading="Treatments" trailing="thoughtfully chosen" />
      </template>

      <template #body>
        <influencertwo-image-card v-for="i in 6" :key="i" size="lg">
          <template #title>
            Acne & Breakouts
          </template>
  
          <template #description>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sed tempore quisquam eligendi nobis.
          </template>
        </influencertwo-image-card>
      </template>
    </influencertwo-six-grid>

    <u-container>
      <div class="rounded-2xl p-10 bg-slate-100 dark:bg-slate-800 relative">
        <div class="flex justify-between gap-5">
          <div class="flex flex-col items-center justify-center w-6/12">
            <div class="max-w-100">
              <!-- <h2 class="text-6xl font-bold">
                Treatments <br /> <span class="font-light">thoughtfully chosen</span>
              </h2> -->
              <influencertwo-broken-title leading="Treatments" trailing="thoughtfully chosen" />

              <p class="text-sm mt-10">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minus distinctio reiciendis ab, ex dolorem tempore quis, sequi quibusdam laudantium at velit eveniet molestiae harum amet nihil veritatis neque debitis error!
              </p>
            </div>
          </div>

          <nuxt-img src="/back/infl3.jpg" class="aspect-square object-cover w-6/12 rounded-xl" />
          <nuxt-img src="/back/infl3.jpg" class="aspect-square object-cover w-30 h-30 absolute bottom-3/30 right-2/30 rounded-xl" />
        </div>
      </div>
    </u-container>

    <!--  -->
    <influencertwo-two-title-grid>
      <template #title>
        <influencertwo-broken-title leading="Meet" trailing="our team of experts" />
      </template>

      <template #description>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam nobis sed laudantium minima.
      </template>

      <div class="flex items-center gap-2 h-150 w-full mt-10 mx-auto">
        <div class="relative group grow transition-all w-56 rounded-lg overflow-hidden h-150 duration-500 hover:w-full">
          <img class="h-full w-full object-cover object-center" src="https://images.unsplash.com/photo-1719368472026-dc26f70a9b76?q=80&h=800&w=800&auto=format&fit=crop" alt="image">
        </div>
        <div class="relative group grow transition-all w-56 rounded-lg overflow-hidden h-150 duration-500 hover:w-full">
          <img class="h-full w-full object-cover object-center" src="https://images.unsplash.com/photo-1649265825072-f7dd6942baed?q=80&h=800&w=800&auto=format&fit=crop" alt="image">
        </div>
        <div class="relative group grow transition-all w-56 rounded-lg overflow-hidden h-150 duration-500 hover:w-full">
          <img class="h-full w-full object-cover object-center" src="https://images.unsplash.com/photo-1555212697-194d092e3b8f?q=80&h=800&w=800&auto=format&fit=crop" alt="image">
        </div>
        <div class="relative group grow transition-all w-56 rounded-lg overflow-hidden h-150 duration-500 hover:w-full">
          <img class="h-full w-full object-cover object-center" src="https://images.unsplash.com/photo-1729086046027-09979ade13fd?q=80&h=800&w=800&auto=format&fit=crop" alt="image">
        </div>
        <div class="relative group grow transition-all w-56 rounded-lg overflow-hidden h-150 duration-500 hover:w-full">
          <img class="h-full w-full object-cover object-center" src="https://images.unsplash.com/photo-1601568494843-772eb04aca5d?q=80&h=800&w=800&auto=format&fit=crop" alt="image">
        </div>
        <div class="relative group grow transition-all w-56 rounded-lg overflow-hidden h-150 duration-500 hover:w-full">
          <img class="h-full w-full object-cover object-center" src="https://images.unsplash.com/photo-1585687501004-615dfdfde7f1?q=80&h=800&w=800&auto=format&fit=crop" alt="image">
        </div>
      </div>
    </influencertwo-two-title-grid>
  </section>
</template>

<script setup lang="ts">
useStyleTag(`header { background-image: url('/back/infl3.jpg'); background-size: cover; background-repeat: no-repeat; }`)
</script>
