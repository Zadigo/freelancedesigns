<template>
  <section id="artist-1" class="relative">
    <nav class="fixed top-0 left-0 w-full flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 bg-transparent transition-all z-50">
      <nuxt-link to="/" class="font-bold text-2xl uppercase text-white">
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
        <a href="#" class="block">Home</a>
        <a href="#" class="block">About</a>
        <a href="#" class="block">Contact</a>
      </div>

      <div class="hidden sm:flex items-center gap-8 text-white font-bold text-xl">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>
    </nav>

    <div :style="{ background: `url(/back/pink.jpg)`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat' }" class="h-screen w-full relative">
      <div class="text-white max-w-2xl space-y-5 p-10 absolute top-30">
        <h1 class="text-7xl font-bold leading-20">Make You Make Up Flawless</h1>
        <p class="font-light leading-10 text-xl">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque odio, amet officiis placeat nam consequatur. ``
          At voluptate nemo placeat facilis ab eius sed accusamus dolorem id aspernatur. Deleniti, facilis beatae.
        </p>
        <u-button variant="solid" color="primary" size="xl" label="Start enjoying" class="rounded-full" />
      </div>

      <div class="grid grid-rows-2 grid-cols-4 gap-10 absolute top-30 right-0 p-10 max-w-100 text-white">
        <div class="col-span-3">
          <h3 class="font-bold uppercase">10 tipes makeup for beginners</h3>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
          <u-button variant="ghost" color="primary" class="mt-5" label="Read more" />
        </div>
        
        <div class="col-span-3 col-start-2">
          <h3 class="font-bold uppercase">10 tipes makeup for beginners</h3>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
          <u-button variant="ghost" color="primary" class="mt-5" label="Read more" />
        </div>
      </div>
    </div>
  </section>
</template>
