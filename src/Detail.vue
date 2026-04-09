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
    <article class="active">
        <!-- Film Info Section -->
        <header>
            <h2 class="major">{{ item.name }}</h2>
        </header>
        <span class="image main" id="film"></span>
        
        <div class="info-badges">
            <label class="category-label">{{ item.category }}</label>
            <div class="revie-text">Rating: {{ item.revies }}</div>
        </div>
        
        <hr class="separator" />
        
        <!-- Comments Section -->
        <div id="comments" class="content-section">
            <h3 class="minor">Comments</h3>
            <ul class="alt">
                <li id="comment" v-for="(comm, index) in item.comments" :key="index">
                    {{ comm }}
                </li>
            </ul>
            
            <form @submit.prevent class="form-section">
                <div class="fields">
                    <div class="field">
                        <input type="text" v-model="myComm" placeholder="Add comment" />
                    </div>
                </div>
                <ul class="actions">
                    <li><button @click="addComm" class="button primary">Add comment</button></li>
                </ul>
            </form>
        </div>
        
        <hr class="separator" />
        
        <!-- Rate Section -->
        <div class="revie form-section">
            <h3 class="minor">Rate the film</h3>
            <form @submit.prevent>
                <div class="fields">
                    <div class="field half">
                        <label>Rating (0-5)</label>
                        <input
                            v-model="myRate"
                            type="number"
                            placeholder="0-5"
                            min="0"
                            max="5"
                            class="rate-input"
                        />
                    </div>
                </div>
                <ul class="actions">
                    <li><button @click="rateFilm" class="button primary">Rate</button></li>
                </ul>
            </form>
        </div>
        
        <pre class="debug-data">{{ item }}</pre>
        
        <RouterLink to="/" class="close">Close</RouterLink>
    </article>
</template>

<style scoped>
/* Article View Styling */
article.active {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
    background-color: var(--bg-overlay);
    border-radius: var(--size-border-radius);
    padding: 3.5rem 2.5rem 1.5rem 2.5rem;
    position: relative;
    width: 40rem;
    max-width: 100%;
    margin: 0 auto;
    transition: opacity 0.325s ease-in-out, transform 0.325s ease-in-out;
}

h2.major {
    border-bottom: solid var(--size-border-width) var(--border);
    width: max-content;
    padding-bottom: 0.5rem;
    margin: 0 0 2rem 0;
}

h3.minor {
    border-bottom: solid var(--size-border-width) var(--border-bg);
    padding-bottom: 0.5rem;
    margin-top: 2rem;
    margin-bottom: 1.5rem;
    font-size: 1rem;
}

#film.image.main {
    display: block;
    margin: 0 0 2rem 0;
    width: 100%;
    height: 300px;
    background-color: rgba(255, 255, 255, 0.05);
    border-radius: 8px;
    background-image: repeating-linear-gradient(
        45deg,
        rgba(255,255,255,0.025),
        rgba(255,255,255,0.025) 10px,
        transparent 10px,
        transparent 20px
    );
}

.info-badges {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
}

.category-label {
    display: inline-block;
    padding: 0.5rem 1rem;
    background: var(--border-bg);
    border-radius: var(--size-border-radius);
    font-size: 0.8rem;
    font-weight: var(--font-weight-bold);
    color: var(--fg-bold);
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing);
    margin: 0;
}

.revie-text {
    font-size: 1.2rem;
    font-weight: var(--font-weight-bold);
    color: var(--bg);
    background: linear-gradient(135deg, #d4af37, #f3e5ab);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
    padding: 0.4rem 1.2rem;
    border-radius: 20px;
    margin: 0;
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing);
}

.separator {
    border: 0;
    border-bottom: solid 1px var(--border-bg);
    margin: 2.5rem 0;
}

/* Lists */
ul.alt {
    list-style: none;
    padding-left: 0;
}

ul.alt li {
    border-top: solid var(--size-border-width) var(--border-bg-alt);
    padding: 1rem 0;
    color: var(--fg-light);
}

ul.alt li:first-child {
    border-top: 0;
    padding-top: 0;
}

/* Forms */
form {
    margin: 0 0 var(--size-element-margin) 0;
}

.form-section {
    margin-top: 2rem;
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
input[type="number"] {
    appearance: none;
    background: var(--border-bg);
    border-radius: var(--size-border-radius);
    border: solid var(--size-border-width) var(--border-bg-alt);
    color: inherit;
    display: block;
    outline: 0;
    padding: 0 1rem;
    text-decoration: none;
    width: 100%;
    height: var(--size-element-height);
    font-family: var(--font-family);
    transition: border-color 0.2s ease-in-out;
}

input[type="text"]:focus,
input[type="number"]:focus {
    border-color: var(--border);
    box-shadow: 0 0 0 1px var(--border);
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

.fields > .field.half {
    width: 50%;
}

@media screen and (max-width: 480px) {
    .fields > .field.half {
        width: 100%;
    }
}

/* Buttons */
ul.actions {
    display: flex;
    cursor: default;
    list-style: none;
    margin-bottom: var(--size-element-margin);
    padding-left: 0;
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

/* Close Button Override */
.close {
    display: block;
    position: absolute;
    top: 0;
    right: 0;
    width: 5rem;
    height: 5rem;
    cursor: pointer;
    text-indent: 5rem;
    overflow: hidden;
    white-space: nowrap;
    border-bottom: 0;
    color: transparent !important;
}

.close:before {
    content: '';
    display: block;
    position: absolute;
    top: 1.25rem;
    left: 1.25rem;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 100%;
    background-position: center;
    background-repeat: no-repeat;
    background-size: 20px 20px;
    background-image: url('data:image/svg+xml;charset=utf8,%3Csvg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="20px" height="20px" viewBox="0 0 20 20" zoomAndPan="disable"%3E%3Cstyle%3Eline %7B stroke: %23ffffff; stroke-width: 1; %7D%3C/style%3E%3Cline x1="2" y1="2" x2="18" y2="18" /%3E%3Cline x1="18" y1="2" x2="2" y2="18" /%3E%3C/svg%3E');
    transition: background-color var(--duration-transition) ease-in-out;
}

.close:hover:before {
    background-color: var(--border-bg);
}

.close:active:before {
    background-color: var(--border-bg-alt);
}

/* Pre */
pre.debug-data {
    background: var(--border-bg);
    border-radius: var(--size-border-radius);
    padding: 1rem;
    overflow-x: auto;
    font-size: 0.8rem;
    font-family: 'Courier New', monospace;
    color: var(--fg-light);
    margin-top: 2rem;
}
</style>