<script setup>
import { getData } from "./data.js";
import { ref, computed } from "vue";

const data = ref(getData() || []);
const looksUp = ref("");
const categoryTag = ref("");
const specificTag = ref("");
const minRate = ref("");

// name & tag sort
const filteredData = computed(() => {
    return data.value.filter((card) => {
        const matchesName = card.name
            .toLowerCase()
            .includes(looksUp.value.toLowerCase());
        const matchesCategory =
            categoryTag.value === "" || card.category === categoryTag.value;
        const matchesTag =
            specificTag.value === "" || card.tags.includes(specificTag.value);
        const numericRating = parseFloat(card.revies.split("/")[0]);
        const matchesReview =
            minRate.value === "" || numericRating >= parseFloat(minRate.value);
        return matchesName && matchesTag && matchesCategory && matchesReview;
    });
});
</script>

<template>
    <h1>LIST</h1>
    <label>Look up</label>
    <input placeholder="Name here" v-model="looksUp" />

    <select v-model="categoryTag">
        <option value="">All Categories</option>
        <option value="comedy">Comedy</option>
        <option value="sci-fi">Sci-Fi</option>
        <option value="action">Action</option>
        <option value="drama">Drama</option>
        <option value="animation">Animation</option>
        <option value="thriller">Thriller</option>
        <option value="romance">Romance</option>
    </select>
    <select v-model="specificTag">
        <option value="">All Tags</option>
        <option value="party">Party</option>
        <option value="friends">Friends</option>
        <option value="dreams">Dreams</option>
        <option value="thriller">Thriller</option>
        <option value="drama">Drama</option>
        <option value="history">History</option>
        <option value="superhero">Superhero</option>
        <option value="crime">Crime</option>
        <option value="family">Family</option>
        <option value="musical">Musical</option>
        <option value="epic">Epic</option>
        <option value="space">Space</option>
        <option value="psychological">Psychological</option>
        <option value="adventure">Adventure</option>
        <option value="cyberpunk">Cyberpunk</option>
        <option value="action">Action</option>
        <option value="life">Life</option>
        <option value="romance">Romance</option>
        <option value="social">Social</option>
    </select>
    <select v-model="minRate">
        <option value="">Any Rating</option>
        <option value="4.5">Rating >= 4.5</option>
        <option value="4">Rating >= 4.0</option>
        <option value="3">Rating >= 3.0</option>
        <option value="2">Rating >= 2.0</option>
    </select>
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
