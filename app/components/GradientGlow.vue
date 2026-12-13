<template>
  <!-- A purely decorative soft glow behind the hero and CTA.
       - pointer-events-none: clicks pass straight through it.
       - absolute + left-1/2 + -translate-x-1/2: centre it horizontally.
       - var(--ui-primary): the accent color defined in app.config.ts (cyan).
         Change the color there and this glow follows automatically.
       Where this div sits is controlled by the class passed from the parent,
       e.g. <GradientGlow class="top-0 w-2/3 h-1/2" />. -->
  <div
    class="pointer-events-none absolute left-1/2 -translate-x-1/2"
    style="background: radial-gradient(ellipse at center, color-mix(in oklch, var(--ui-primary) 6%, transparent) 0%, transparent 70%);"
  />
</template>
