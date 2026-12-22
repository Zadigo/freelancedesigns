<template>
  <section id="artist-1" class="relative">
    <nav class="fixed top-0 left-0 w-full flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-10 py-4 bg-transparent transition-all z-50">
      <nuxt-link to="/" class="font-bold text-md lg:text-2xl uppercase text-white">
        Some Artist Studio
      </nuxt-link>

      <button aria-label="Menu" id="menu-toggle" class="sm:hidden">
        <svg width="21" height="15" viewBox="0 0 21 15" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="21" height="1.5" rx=".75" fill="#426287" />
          <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
          <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#426287" />
        </svg>
      </button>

      <div id="mobile-menu" class="hidden absolute top-15 left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden">
        <a href="#" class="block">About</a>
        <a href="#" class="block">Products</a>
        <a href="#" class="block">Blog</a>
        <a href="#" class="block">Contact</a>
      </div>

      <div class="hidden sm:flex items-center gap-8 text-white font-bold text-xl">
        <a href="#" class="block">About</a>
        <a href="#" class="block">Products</a>
        <a href="#" class="block">Blog</a>
        <a href="#" class="block">Contact</a>
      </div>
    </nav>

    <!-- <div :style="{ background: `url(/back/pink.jpg)`, backgroundSize: 'cover', backgroundPositionX: '80px', backgroundRepeat: 'no-repeat' }" class="h-screen w-full relative"> -->
    <div class="overflow-hidden h-screen">
      <nuxt-img src="/back/pink.jpg" class="h-full w-full aspect-square object-cover z-10 scale-100 md:scale-120 lg:scale-118 mx-0 md:mx-20 lg:mx-30" />
      
      <div class="text-white max-w-full md:max-w-110 lg:max-w-145 space-y-5 px-10 absolute top-3/12">
        <h1 class="text-4xl md:text-5xl lg:text-7xl font-bold leading-10 md:leading-15">Make Your Make Up Flawless</h1>
        <p class="font-light leading-6 md:leading-8 text-sm md:text-md lg:text-lg">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque odio, amet officiis placeat nam consequatur.
          At voluptate nemo placeat facilis ab eius sed accusamus dolorem id aspernatur. Deleniti, facilis beatae.
        </p>
        <u-button variant="solid" color="primary" size="xl" label="Start enjoying" class="rounded-full" />
      </div>

      <div class="hidden md:block absolute md:top-3/12 left-9/12 max-w-50 text-white">
        <h3 class="font-bold uppercase">10 tipes makeup for beginners</h3>
        <p class="text-sm md:text-md">Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
        <u-button variant="ghost" color="primary" class="mt-5" label="Read more" />
      </div>
      
      <div class="hidden md:block absolute md:top-7/12 lg:top-6/12 left-10/12 max-w-50 text-white">
        <h3 class="font-bold uppercase">10 tipes makeup for beginners</h3>
        <p class="text-sm md:text-md">Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
        <u-button variant="ghost" color="primary" class="mt-5" label="Read more" />
      </div>
    </div>
  </section>
</template>
