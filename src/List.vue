<script setup>
import { getData } from './data.js'
import { ref, computed } from 'vue'

const data = ref(getData() || [])
const looksUp = ref('')

const filteredData = computed(() => {
  return data.value.filter(card => {
    if (!card?.name) return false
    if (looksUp.value === '') return true
    return card.name.toLowerCase().includes(looksUp.value.toLowerCase())
  })
})
</script>

<template>
  <h1>LIST</h1>
  <label>Look up</label>
  <input placeholder="look up" v-model="looksUp" />

  <div class="wrapper">
    <div v-for="card in filteredData" :key="card.id" class="film-card">
      <h3 class="name">{{ card.name }}</h3>
      <div>
        <p>{{ card.category }}</p>
        <label>{{ card.tags }}</label>
      </div>
      <h3>Reviews: {{ card.revies }}</h3>
      <RouterLink :to="`/detail/${card.id}`">Watch</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.wrapper {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin: 0 1%;
}

.film-card {
  border: 3px solid black;
  border-radius: 0.4em;
  padding: 10px;
  max-width: 300px;
  box-sizing: border-box;
}

.name {
  text-align: center;
}
</style>