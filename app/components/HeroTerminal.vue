<script setup lang="ts">
// TypeScript "interfaces" describe the shape of the data this component expects.
// This matches the `terminal.lines` structure in content/index.yml exactly.
interface TerminalSegment {
  text: string
  style: string
}

interface TerminalLine {
  segments: TerminalSegment[]
}

// defineProps declares what the parent must pass in.
// In index.vue it is used like this: <HeroTerminal :lines="page.terminal.lines" />
// The `{}` around lines is a small Vue trick that keeps it reactive when destructured.
const { lines } = defineProps<{
  lines: TerminalLine[]
}>()

// Maps the `style` names from the YAML to Tailwind text-color classes.
// Want a new color? Add a key here and use it as `style: your-key` in content/index.yml.
const segmentStyles: Record<string, string> = {
  'prompt': 'text-muted',
  'cmd': 'text-highlighted',
  'flag': 'text-primary',
  'dim': 'text-muted',
  'success': 'text-success',
  'url': 'text-info',
  'metric-good': 'text-primary'
}

// Each line slides in from the left a little later than the one before it.
// The 1.4s base delay lets the hero text animate first.
function lineMotion(index: number) {
  return {
    initial: { opacity: 0, x: -4 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.4, delay: 1.4 + index * 0.4 }
  }
}
</script>

<template>
  <!-- The outer div is the "window". The three spans below are the decorative
       red/yellow/green-style dots in its title bar (they are not buttons). -->
  <div class="overflow-hidden rounded-xl border border-default bg-elevated/50 backdrop-blur-sm ring-1 ring-white/2">
    <div class="flex items-center gap-1.5 border-b border-default p-4 sm:px-6">
      <span class="size-2.5 rounded-full border border-default bg-muted" />
      <span class="size-2.5 rounded-full border border-default bg-muted" />
      <span class="size-2.5 rounded-full border border-default bg-muted" />
    </div>

    <div class="min-h-[200px] p-5 font-mono text-[13px] leading-[1.8] sm:p-6">
      <!-- Nested loops: outer loop over lines, inner loop over each line's segments.
           :class="segmentStyles[segment.style]" picks the color class from the map above. -->
      <Motion
        v-for="(line, lineIndex) in lines"
        :key="lineIndex"
        v-bind="lineMotion(lineIndex)"
      >
        <span
          v-for="(segment, segIndex) in line.segments"
          :key="segIndex"
          :class="segmentStyles[segment.style]"
        >
          {{ segment.text }}
        </span>
      </Motion>
    </div>
  </div>
</template>
