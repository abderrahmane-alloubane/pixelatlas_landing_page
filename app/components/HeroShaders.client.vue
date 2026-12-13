<script setup lang="ts">
// The ".client.vue" in the filename is special in Nuxt: this component is only
// rendered in the browser, never on the server. That matters here because shaders
// use WebGL, which needs a real browser canvas.
// Everything imported here comes from the `shaders` package in package.json.
import { Shader, Pixelate, Plasma, SineWave } from 'shaders/vue'
</script>

<template>
  <!-- Animated background effect: <Plasma> draws the moving colors, <Pixelate>
       breaks it into blocks, and <SineWave> acts as a mask for those blocks.
       The `source: 'idmmbhthud5inxgebqc'` below points at the <SineWave> id. -->
  <Shader>
    <Pixelate
      :gap="{
        type: 'map',
        curve: 0.35,
        source: 'idmmbhthud5inxgebqc',
        channel: 'alphaInverted',
        inputMax: 1,
        inputMin: 0,
        outputMax: 1,
        outputMin: 0.16
      }"
      :roundness="0.2"
      :scale="68"
      :transform="{ rotation: 180 }"
    >
      <!-- Keep the shader aligned with the Pixel Atlas cyan-on-navy palette. -->
      <Plasma
        :balance="57"
        color-a="#52c7dd"
        color-b="#0e1826"
        :contrast="1.6"
        :density="3.3"
        :intensity="1.8"
        :visible="true"
      />
    </Pixelate>
    <SineWave
      id="idmmbhthud5inxgebqc"
      :amplitude="0.1"
      :position="{
        x: 0.5,
        y: 1
      }"
      :softness="0.8"
      :thickness="0.7"
      :visible="false"
    />
  </Shader>
</template>
