<template class="py-10">
  <section class="px-10 py-20">
    <h2 class="text-5xl font-bold mb-20 text-center">
      <slot name="title" />
    </h2>

    <slot>
      <div class="grid grid-cols-3 gap-x-4 gap-y-8">
        <slot name="body" />
      </div>
    </slot>
  </section>
</template>
