// app.config.ts holds settings that can be read at runtime (unlike nuxt.config.ts,
// which is build-time configuration). Nuxt UI uses this file for theming.
// Change `primary` here and every button, badge, link and glow using the accent color updates.
export default defineAppConfig({
  ui: {
    colors: {
      primary: 'cyan', // the accent color: buttons, highlights, gradients
      warning: 'amber',
      neutral: 'slate' // greys used for text, borders and backgrounds
    },
    button: {
      // `slots` styles a part of every UButton. `base` is the outermost element.
      slots: {
        base: 'font-semibold transition-all duration-200'
      },
      // `compoundVariants` means "when these props are combined, add these classes".
      // The first rule gives primary solid buttons their glow effect.
      // The rest set consistent horizontal padding for each button size.
      compoundVariants: [{
        color: 'primary' as const,
        variant: 'solid' as const,
        class: 'hover:bg-primary active:bg-primary shadow-[0_0_20px_var(--btn-glow)] hover:shadow-[0_0_30px_var(--btn-glow-hover)] hover:-translate-y-px active:translate-y-0 [--btn-glow:color-mix(in_oklch,var(--ui-primary)_25%,transparent)] [--btn-glow-hover:color-mix(in_oklch,var(--ui-primary)_35%,transparent)]'
      }, {
        size: 'xs' as const,
        square: false,
        class: { base: 'px-3' }
      }, {
        size: ['sm', 'md'] as const,
        square: false,
        class: { base: 'px-4' }
      }, {
        size: 'lg' as const,
        square: false,
        class: { base: 'px-5' }
      }, {
        size: 'xl' as const,
        square: false,
        class: { base: 'px-6' }
      }]
    }
  }
})
