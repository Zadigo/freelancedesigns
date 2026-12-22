<template>
  <section class="grid grid-cols-12 p-20 rounded-2xl gap-10">
    <div class="col-span-6 space-y-8">
      <div class="uppercase flex items-center font-light text-sm gap-2">
        <icon name="lucide:circle" />
        <slot name="intro" />
      </div>

      <div class="font-bold text-3xl uppercase">
        <slot name="description" />
      </div>
    </div>

    <div class="col-span-6 flex items-center">
      <div class="space-y-8">
        <p class="font-light">
          <slot name="smallIntro" />
        </p>

        <div class="flex justify-end">
          <u-button label="See recent projects" class="rounded-full" size="xl" />
        </div>
      </div>
    </div>

    <div class="col-span-12 border-t border-green-200">
      <slot />
    </div>
  </section>
</template>
