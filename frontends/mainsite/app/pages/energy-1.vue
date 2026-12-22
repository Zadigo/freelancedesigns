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
            <u-button to="/" label="Get a free assessment" class="rounded-full" variant="solid" size="xl" />
            <u-button to="/" label="Get a free assessment" class="rounded-full" variant="outline" size="xl" />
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
    <energy-section-title>
      <template #intro>Solar & Renewable power</template>
      <template #title>Lorem ipsum, dolor sit amet consectetur adipisicing elit</template>
      <template #smallIntro>Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit.</template>
      <template #body>
        <div class="col-span-12 border-t border-green-200">
          <div class="flex gap-5 py-5">
            <div v-for="i in 4" :key="i" class="font-bold text-6xl w-full py-10 not-last:pr-20 not-first:text-center last:text-right not-last:border-r border-green-100">
              50
            </div>
          </div>
        </div>

        <div>{{ output }}</div>
      </template>
    </energy-section-title>

    <energy-section-title>
      <template #intro>Solar & Renewable power</template>
      <template #title>Lorem ipsum, dolor sit amet consectetur adipisicing elit</template>
      <template #smallIntro>Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit.</template>

      <template #default>
        <div v-for="i in 4" :key="i" class="border-t not-last:border-b border-green-50 flex justify-between gap-5 w-full py-10">
          <div class="w-full flex flex-col justify-center gap-4">
            <h3 class="font-bold text-3xl">
              Some title
            </h3>
            
            <p class="font-light">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cupiditate eaque quos, dolore perferendis, ipsa omnis ad ducimus.
            </p>

            <div class="text-sm">
              <span class="text-green-500">02</span> / 2026
            </div>
          </div>

          <motion :preset="VueUseMotions.FadeVisible" class="aspect-square object-cover h-100 w-full">
            <nuxt-img src="/back/energy1.jpg" class="rounded-2xl" />
          </motion>
        </div>
      </template>
    </energy-section-title>

    <energy-section-title>
      <template #intro>Solar & Renewable power</template>
      <template #title>Lorem ipsum, dolor sit amet consectetur adipisicing elit</template>
      <template #smallIntro>Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit.</template>
      
      <div class="grid grid-cols-4 bg-slate-100 rounded-2xl">
        <div v-for="i in 4" :key="i" class="rounded-xl p-5">
          <nuxt-link to="/" class="block cursor-pointer">
            <div class="overflow-hidden rounded-2xl">
              <motion :preset="VueUseMotions.FadeVisible">
                <nuxt-img src="/back/energy1.jpg" class="w-full h-80 hover:scale-120 transition-all ease duration-200" />
              </motion>
            </div>
  
            <p class="font-bold mt-5">Some service</p>
            <p class="font-slate-100 text-sm">Something • Another • Whatnot</p>
          </nuxt-link>
        </div>
      </div>
    </energy-section-title>

    <energy-section-title :cta="false">
      <template #intro>About us</template>
      <template #title>Energy made simple</template>

      <div id="slider">
        <div id="image" :style="{ backgroundImage: `url(/back/energy1.jpg)`, backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }" class="rounded-2xl h-150 w-full" />
        <div id="images" class="grid grid-cols-3 gap-15">
          <div v-for="i in 3" :key="i" class="py-5">
            <span class="text-sm text-green-500 font-bold">0{{ i }}</span>
            <p class="font-bold">Fixed-price quotes</p>
            <p class="text-sm font-light">Lorem ipsum, dolor sit amet consectetur adipisicing elit consectetur adipisicing elit</p>
          </div>
        </div>
      </div>
    </energy-section-title>

    <energy-section-title :cta="false">
      <template #intro>Solar & Renewable power</template>
      <template #title>Lorem ipsum, dolor sit amet consectetur adipisicing elit</template>
      <template #smallIntro>Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit.</template>

      <div class="grid grid-cols-3 gap-5">
        <div v-for="i in 3" class="bg-slate-100 rounded-2xl p-10">
          <div class="flex items-center">
            <p class="font-bold text-3xl">
              15
            </p>
          </div>

          <p class="font-bold mt-5">Free assessment</p>
          <p class="font-light text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit</p>

          <u-separator class="my-5" />

          <ul>
            <motion-group :preset="VueUseMotions.PopVisible">
              <li v-for="i in 3" :key="i" class="flex items-center gap-4">
                <icon name="lucide:check" />
                <span>Some feature</span>
              </li>
            </motion-group>
          </ul>
        </div>

        <div class="col-span-3">
          <u-separator class="my-5" />

          <div class="flex justify-between items-center">
            <p class="text-slate-500"><span class="font-bold">Lorem ipsum</span>, dolor sit amet consectetur </p>
            <u-button label="Book a meeting" class="rounded-full" size="xl" />
          </div>
        </div>
      </div>
    </energy-section-title>

    <energy-section-title :cta="false">
      <template #intro>Services</template>
      <template #title>Lorem ipsum, dolor sit amet consectetur adipisicing elit</template>
      <template #smallIntro>Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit.</template>

      <div class="flex justify-between items-center gap-10">
        <nuxt-img src="/back/energy1.jpg" class="aspect-square h-130 w-4/10 object-cover rounded-2xl" />

        <ul>
          <li v-for="i in 4" :key="i" class="py-5 border-t border-b border-green-50 flex justify-between gap-10 items-center">
            <div>
              <div class="font-bold text-2xl">Commercial solar {{ i }}</div>
              <p class="text-sm">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate sapiente deleniti odio doloremque debitis ut.</p>
            </div>
            
            <div class="flex items-center p-5 gap-3">
              <p class="font-semibold text-lg">$15</p>
              <u-button label="Learn more" class="rounded-full" size="sm" />
            </div>
          </li>
        </ul>
      </div>
    </energy-section-title> 

    <div class="rounded-2xl bg-slate-100 overflow-hidden flex justify-between items-center">
      <div class="p-20 w-1/2 space-y-5">
        <!-- <div class="p-5 rounded-full uppercase bg-yellow-100 text-sm flex items-center gap-2">
          <icon name="lucide:star" class="text-lg" />
          Rated 4.9/5 by our customers
        </div> -->
      
        <h3 class="font-bold text-5xl">
          Ready to power your future?
        </h3>

        <p class="text-sm font-light">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Suscipit veritatis, illum fugiat aut tenetur facilis
        </p>

        <div class="flex gap-2 mt-10">
          <u-button to="/" label="Book my assesment" class="rounded-full" variant="solid" size="xl" />
          <u-button to="/" label="Learn more" class="rounded-full" variant="outline" size="xl" />
        </div>

        <u-separator class="my-10" />

        <ul class="inline-flex gap-5">
          <li v-for="i in 3" :key="i" class="flex items-center gap-1">
            <icon name="lucide:check" />
            <span>Some feature</span>
          </li>
        </ul>
      </div>

      <motion :class="VueUseMotions.FadeVisible" clas="w-1/2 overflow-hidden">
        <nuxt-img src="/back/energy1.jpg" class="aspect-square h-150 object-cover" />
      </motion>
    </div>
  </section>
</template>

<script setup lang="ts">
// https://dribbble.com/shots/27996565-Heliora-Solar-Energy-Company-Landing-Page

import { TransitionPresets } from '@vueuse/core'

useStyleTag(`#hero { background-image: url('/back/energy1.jpg'); background-size: cover; background-repeat: no-repeat; }`)

/**
 * Statistics
 */

const statisticEl = shallowRef(50)
const output  = useTransition(statisticEl, {
  delay: 5000,
  easing: TransitionPresets.easeInOutCubic,
})
</script>
