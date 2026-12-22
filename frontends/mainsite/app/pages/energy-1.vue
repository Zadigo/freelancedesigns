<template>
  <section id="energy" class="p-5 leading-7">
    <!-- Hero section -->
    <header id="hero" class="w-full h-[90vh] rounded-2xl relative p-20 text-green-100">
      <div class="max-w-3xl mt-20 space-y-8">
        <div class="uppercase flex items-center font-light text-sm gap-2">
          <icon name="lucide:circle" />
          <span>Solar & Renewable power</span>
        </div>

        <h1 class="text-7xl font-bold leading-16">
          Clean energy <br /> that simply works
        </h1>
      </div>

      <div class="absolute bottom-20 right-0 max-w-150 space-y-5 p-10 flex flex-col items-end">
        <motion :preset="VueUseMotions.SlideVisibleOnceTop" :duration="600">
          <p class="text-white font-light">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita laboriosam, 
            repellat non temporibus fugiat sapiente culpa explicabo nesciunt dolorem tempore
          </p>
        </motion>
        
        <motion :preset="VueUseMotions.SlideVisibleOnceLeft" :duration="300">
          <div class="flex gap-2">
            <u-button label="Get a free assessment" class="rounded-full" variant="solid" size="xl" />
            <u-button label="Get a free assessment" class="rounded-full" variant="outline" size="xl" />
          </div>
        </motion>
      </div>

      <!-- <u-separator class="w-full py-20" /> -->

      <ul class="absolute bottom-2 right-0 inline-flex gap-5 p-10">
        <li v-for="i in 3" :key="i" class="flex items-center gap-2">
          <icon name="lucide:circle-check" class="text-green-500" />
          Feature 1
        </li>
      </ul>
    </header>

    <!-- Statistics -->
    <section class="grid grid-cols-12 p-20 rounded-2xl gap-10">
      <div class="col-span-6 space-y-8">
        <div class="uppercase flex items-center font-light text-sm gap-2">
          <icon name="lucide:circle" />
          <span>Solar & Renewable power</span>
        </div>

        <div class="font-bold text-3xl uppercase">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit
        </div>
      </div>

      <div class="col-span-6 flex items-center">
        <div class="space-y-8">
          <p class="font-light">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
  
          <div class="flex justify-end">
            <u-button label="See recent projects" class="rounded-full" size="xl" />
          </div>
        </div>
      </div>

      <div class="col-span-12 border-t border-green-200">
        <div class="flex gap-5 py-5">
          <div v-for="i in 4" :key="i" class="font-bold text-6xl w-full py-10 not-last:pr-20 not-first:text-center last:text-right not-last:border-r border-green-100">
            50
          </div>
        </div>
      </div>
    </section>
  </section>
</template>

<script setup lang="ts">
useStyleTag(`#hero { background-image: url('/back/energy1.jpg'); background-size: cover; background-repeat: no-repeat }`)
</script>
