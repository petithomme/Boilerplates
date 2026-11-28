<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useCounterStore } from './stores/counter';

const counter = useCounterStore();
const { count, doubleCount } = storeToRefs(counter);
</script>

<template>
  <main>
    <h1>Vue + Pinia</h1>
    <p>A small counter with shared state. Make it your own.</p>
    <section class="counter" aria-label="Counter example">
      <output class="count" aria-label="Count" aria-live="polite">{{ count }}</output>
      <div class="controls">
        <button type="button" @click="counter.decrement()">Decrease</button>
        <button type="button" @click="counter.increment()">Increase</button>
        <button type="button" @click="counter.reset()">Reset</button>
      </div>
      <p>Double: <output aria-label="Double count">{{ doubleCount }}</output></p>
    </section>
    <p class="hint">State resets when you reload the page.</p>
  </main>
</template>
