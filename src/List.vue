<script setup>
import { getData } from './data'
import { ref } from "vue";

const data = ref(getData())

</script>

<template>
  <h1> LIST </h1>
  <pre>
    {{ data }}
  </pre>
</template>

<style scoped>

</style>