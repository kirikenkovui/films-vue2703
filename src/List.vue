<script setup>
import { getData } from './data.js'
import { ref } from "vue";

const data = ref(getData())

</script>

<template>
  <h1> LIST </h1>
  <div class="wrapper">
    <div class="film-card" v-for="card in data">
      <h3 class="name">{{card.name}}</h3>
      <div>
        <p>{{ card.category }}</p>  
        <label >{{card.tags }}</label>
      </div>
      <h3>Revies: {{ card.revies }}</h3>
      <RouterLink :to="`/detail/${card.id}`">Watch</RouterLink>
    </div>
  </div>
  <pre>
    {{ data }}
  </pre>
</template>

<style scoped>
.wrapper{
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
  margin: 0 1%;
}
.film-card{
  border: 3px solid black;
  border-radius: 0.4em;
}
.name{
  text-align: center;
}
</style>