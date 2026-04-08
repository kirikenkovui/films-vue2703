<script setup>
import { getData } from "./data.js";
import { ref, computed } from "vue";
import { useRoute } from "vue-router";

const storedData = localStorage.getItem("data");
const data = ref(storedData ? JSON.parse(storedData) : getData());

const route = useRoute();
const myComm = ref("");
const myRate = ref(0);
const item = computed(() => {
    const id = Number(route.params.id);
    return data.value.find((i) => i.id === id);
});

const addComm = () => {
    if (!myComm.value.trim()) return;

    item.value.comments.push(myComm.value);

    localStorage.setItem("data", JSON.stringify(data.value));

    myComm.value = "";
};

const rateFilm = () => {
    if (!myRate.value) return;

    item.value.myRate = Number(myRate.value);

    localStorage.setItem("data", JSON.stringify(data.value));

    myRate.value = 0;
};
</script>

<template>
    <h1>DETAIL</h1>
    <h2 style="text-align: center">{{ item.name }}</h2>
    <div id="film"></div>
    <label>{{ item.category }}</label>
    <div id="comments">
        <div class="revie-text">{{ item.revies }}</div>
        <div id="comment" v-for="(comm, index) in item.comments" :key="index">
            {{ comm }}
        </div>
        <input v-model="myComm" placeholder="Add comment" />
        <button @click="addComm">Add comment</button>
    </div>
    <div classs="revie">
        <label>Rate the film</label
        ><input
            v-model="myRate"
            type="number"
            placeholder="0-5"
            min="0"
            max="5"
            class="rate-input"
        />
        <button @click="rateFilm" class="rate-button">Rate</button>
    </div>
    <pre>{{ item }}</pre>
</template>

<style scoped>
#film {
    width: 600px;
    height: 300px;
    background-color: grey;
    margin: 0 auto;
}

.revie-text {
    float: right;
    margin-right: 10%;
    font-size: 50px;
    font-weight: 700;
    color: green;
}

.rate-button {
    display: block;
}
</style>
