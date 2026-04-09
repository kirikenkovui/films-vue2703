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
    <div class="list-container">
        <h1 class="major">LIST</h1>
        
        <form @submit.prevent>
            <div class="fields">
                <div class="field">
                    <label>Look up</label>
                    <input type="text" placeholder="Name here" v-model="looksUp" />
                </div>
                
                <div class="field third">
                    <label>Category</label>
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
                </div>
                
                <div class="field third">
                    <label>Tag</label>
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
                </div>
                
                <div class="field third">
                    <label>Rating</label>
                    <select v-model="minRate">
                        <option value="">Any Rating</option>
                        <option value="4.5">Rating >= 4.5</option>
                        <option value="4">Rating >= 4.0</option>
                        <option value="3">Rating >= 3.0</option>
                        <option value="2">Rating >= 2.0</option>
                    </select>
                </div>
            </div>
        </form>

        <div class="wrapper">
            <div v-for="card in filteredData" :key="card.id" class="film-card box">
                <h3 class="name">{{ card.name }}</h3>
                <div class="card-meta">
                    <p class="category">{{ card.category }}</p>
                    <label class="tags">{{ card.tags }}</label>
                </div>
                <h3 class="reviews">Reviews: {{ card.revies }}</h3>
                <ul class="actions">
                    <li><RouterLink class="button primary" :to="`/detail/${card.id}`">Watch</RouterLink></li>
                </ul>
            </div>
        </div>
    </div>
</template>

<style scoped>
.list-container {
    width: 100%;
    max-width: 60rem;
    padding: 1.5rem;
    background-color: var(--bg-overlay);
    border-radius: var(--size-border-radius);
}

h1.major {
    border-bottom: solid var(--size-border-width) var(--border);
    width: max-content;
    padding-bottom: 0.5rem;
    margin: 0 0 2rem 0;
}

form {
    margin: 0 0 var(--size-element-margin) 0;
}

label {
    color: var(--fg-bold);
    display: block;
    font-size: 0.9rem;
    font-weight: var(--font-weight-bold);
    margin: 0 0 0.5rem 0;
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing);
}

input[type="text"],
select {
    appearance: none;
    background: var(--border-bg);
    border-radius: var(--size-border-radius);
    border: 1px solid #333333;
    color: inherit;
    display: block;
    outline: 0;
    padding: 0 1rem;
    text-decoration: none;
    width: 100%;
    height: var(--size-element-height);
    font-family: var(--font-family);
}

input[type="text"]:focus,
select:focus {
    border-color: #eeeeee;
    box-shadow: 0 0 0 1px #eeeeee;
}

select {
    background-image: url('data:image/svg+xml;charset=utf8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="40" height="40" preserveAspectRatio="none" viewBox="0 0 40 40"%3E%3Cpath d="M9.4,12.3l10.4,10.4l10.4-10.4c0.2-0.2,0.5-0.4,0.9-0.4c0.3,0,0.6,0.1,0.9,0.4l3.3,3.3c0.2,0.2,0.4,0.5,0.4,0.9 c0,0.4-0.1,0.6-0.4,0.9L20.7,31.9c-0.2,0.2-0.5,0.4-0.9,0.4c-0.3,0-0.6-0.1-0.9-0.4L4.3,17.3c-0.2-0.2-0.4-0.5-0.4-0.9 c0-0.4,0.1-0.6,0.4-0.9l3.3-3.3c0.2-0.2,0.5-0.4,0.9-0.4S9.1,12.1,9.4,12.3z" fill="%23ffffff" /%3E%3C/svg%3E');
    background-size: 1.25rem;
    background-repeat: no-repeat;
    background-position: calc(100% - 1rem) center;
    padding-right: 2.75rem;
    text-overflow: ellipsis;
}

select option {
    color: #ffffff;
    background: var(--bg);
}

.fields {
    display: flex;
    flex-wrap: wrap;
    width: calc(100% + 1.5rem);
    margin: -1.5rem 0 2rem -1.5rem;
}

.fields > .field {
    padding: 1.5rem 0 0 1.5rem;
    width: 100%;
}

.fields > .field.third {
    width: 33.33333%;
}

@media screen and (max-width: 736px) {
    .fields > .field.third {
        width: 100%;
    }
}

.wrapper {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

@media screen and (max-width: 900px) {
    .wrapper {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media screen and (max-width: 600px) {
    .wrapper {
        grid-template-columns: 1fr;
    }
}

.box {
    border: solid var(--size-border-width) var(--border);
    margin-bottom: var(--size-element-margin);
    padding: 1.5em;
    border-radius: var(--size-border-radius);
    background: var(--border-bg);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.box .name {
    text-align: center;
    margin-bottom: 1rem;
    border-bottom: dotted 1px var(--border-bg-alt);
    padding-bottom: 1rem;
}

.card-meta {
    margin-bottom: 1rem;
    flex-grow: 1;
}

.card-meta .category {
    margin-bottom: 0.5rem;
    font-weight: var(--font-weight-bold);
    color: var(--fg-bold);
}

.card-meta .tags {
    font-size: 0.7rem;
    color: #cccccc;
    display: inline-block;
    background: var(--border-bg-alt);
    padding: 0.3rem 0.6rem;
    border-radius: 4px;
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing);
}

.reviews {
    font-size: 0.9rem;
    margin-bottom: 1.5rem;
    color: #cccccc;
    margin-top: auto;
}

ul.actions {
    display: flex;
    cursor: default;
    list-style: none;
    margin-bottom: var(--size-element-margin);
    padding-left: 0;
    margin: 0;
    justify-content: center;
}

ul.actions li {
    padding: 0 0 0 1rem;
    vertical-align: middle;
}

ul.actions li:first-child {
    padding-left: 0;
}

.button {
    appearance: none;
    transition: background-color var(--duration-transition) ease-in-out, color var(--duration-transition) ease-in-out;
    background-color: transparent;
    border-radius: var(--size-border-radius);
    border: 0;
    box-shadow: inset 0 0 0 var(--size-border-width) var(--border);
    color: var(--fg-bold);
    cursor: pointer;
    display: inline-block;
    font-size: 0.8rem;
    font-weight: var(--font-weight-bold);
    height: var(--size-element-height);
    letter-spacing: var(--letter-spacing);
    line-height: var(--size-element-height);
    padding: 0 1.5rem;
    text-align: center;
    text-decoration: none;
    text-transform: uppercase;
    white-space: nowrap;
}

.button:hover {
    background-color: var(--border-bg);
}

.button:active {
    background-color: var(--border-bg-alt);
}

.button.primary {
    background-color: var(--fg-bold);
    color: var(--bg) !important;
}

.button.primary:hover {
    background-color: transparent;
    color: var(--fg-bold) !important;
}
</style>