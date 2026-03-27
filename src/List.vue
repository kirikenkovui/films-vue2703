<script setup>
import { getData } from './data'
import {computed} from "vue";

const data = computed(() => getData())

</script>

<template>
  <h1> LIST </h1>
  <pre>
    {{ data }}
  </pre>
</template>

<style scoped>

</style>