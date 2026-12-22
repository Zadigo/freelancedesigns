<template>
  <div class="px-10 py-10">
    <div class="grid grid-cols-12 pt-10 pb-20">
      <h2 class="font-bold text-5xl leading-14 col-span-9">
        <slot name="title" />
      </h2>

      <p class="font-sm font-light col-span-3">
        <slot name="description" />
      </p>
    </div>

    <slot />
  </div>
</template>
