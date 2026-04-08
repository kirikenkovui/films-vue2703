<script setup></script>

<template>
  <div id="wrapper">
    <header id="header">
      <div class="content">
        <div class="inner">
          <h1>Films</h1>
        </div>
      </div>
      <nav>
        <ul>
          <li><RouterLink to="/">Home</RouterLink></li>
          <li><RouterLink to="/detail/1">About</RouterLink></li>
        </ul>
      </nav>
    </header>

    <main id="main">
      <RouterView />
    </main>
  </div>
</template>

<style>
/* Dimension Global Styles */
@import url("https://fonts.googleapis.com/css?family=Source+Sans+Pro:300italic,600italic,300,600");

:root {
  --bg: #1b1f22;
  --bg-alt: #000000;
  --bg-overlay: rgba(19, 21, 25, 0.5);
  --fg: #ffffff;
  --fg-bold: #ffffff;
  --fg-light: rgba(255, 255, 255, 0.5);
  --border: #ffffff;
  --border-bg: rgba(255, 255, 255, 0.075);
  --border-bg-alt: rgba(255, 255, 255, 0.175);
  --font-family: 'Source Sans Pro', sans-serif;
  --font-weight: 300;
  --font-weight-bold: 600;
  --letter-spacing: 0.2rem;
  --letter-spacing-heading: 0.5rem;
  --size-border-radius: 4px;
  --size-border-width: 1px;
  --size-element-height: 2.75rem;
  --size-element-margin: 2rem;
  --duration-transition: 0.2s;
}

html, body, div, span, h1, h2, h3, h4, h5, h6, p, a, ul, li, form, label, article, footer, header, nav, section, select, input, button {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 100%;
  font: inherit;
  vertical-align: baseline;
}

article, footer, header, nav, section {
  display: block;
}

html {
  box-sizing: border-box;
}

*, *:before, *:after {
  box-sizing: inherit;
}

body {
  background: var(--bg);
  line-height: 1;
  -webkit-text-size-adjust: none;
  font-family: var(--font-family);
  font-weight: var(--font-weight);
  font-size: 16pt;
  line-height: 1.65;
  color: var(--fg);
}

ul {
  list-style: none;
}

a {
  transition: border-bottom-color var(--duration-transition) ease-in-out, color var(--duration-transition) ease-in-out;
  border-bottom: dotted 1px var(--border-bg-alt);
  color: inherit;
  text-decoration: none;
}

a:hover {
  border-bottom-color: transparent;
  color: var(--fg-bold);
}

h1, h2, h3, h4, h5, h6 {
  color: var(--fg-bold);
  font-weight: var(--font-weight-bold);
  line-height: 1.5;
  margin: 0 0 var(--size-element-margin) 0;
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-heading);
}

h1 { font-size: 2.25em; }
h2 { font-size: 1.5em; }
h3 { font-size: 1.125em; }

p {
  margin: 0 0 var(--size-element-margin) 0;
}

/* App Wrapper & Header */
#wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  position: relative;
  min-height: 100vh;
  width: 100%;
  padding: 2rem 1rem;
  z-index: 3;
}

#wrapper:before {
  content: '';
  display: block;
}

#header {
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.325s ease-in-out, filter 0.325s ease-in-out, opacity 0.325s ease-in-out;
  background-image: radial-gradient(rgba(0, 0, 0, 0.25) 25%, transparent 55%);
  max-width: 100%;
  text-align: center;
  margin-bottom: 2rem;
}

#header > .content {
  border-style: solid;
  border-color: var(--border);
  border-top-width: var(--size-border-width);
  border-bottom-width: var(--size-border-width);
  max-width: 100%;
}

#header > .content > .inner {
  transition: max-height 0.75s ease, padding 0.75s ease, opacity 0.325s ease-in-out;
  transition-delay: 0.25s;
  padding: 3rem 2rem;
  max-height: 40rem;
  overflow: hidden;
}

#header > .content > .inner h1 {
  font-size: 3.5rem;
  font-weight: 600;
  letter-spacing: 0.5rem;
  margin: 0;
}

#header nav {
  margin-top: 1.5rem;
}

#header nav ul {
  display: flex;
  margin-bottom: 0;
  list-style: none;
  padding-left: 0;
  border: solid var(--size-border-width) var(--border);
  border-radius: var(--size-border-radius);
}

#header nav ul li {
  padding-left: 0;
  border-left: solid var(--size-border-width) var(--border);
}

#header nav ul li:first-child {
  border-left: 0;
}

#header nav ul li a {
  display: block;
  min-width: 7.5rem;
  height: var(--size-element-height);
  line-height: var(--size-element-height);
  padding: 0 1.25rem 0 1.45rem;
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing);
  font-size: 0.8rem;
  border-bottom: 0;
}

#header nav ul li a:hover {
  background-color: var(--border-bg);
}

#header nav ul li a:active {
  background-color: var(--border-bg-alt);
}

#main {
  flex-grow: 1;
  flex-shrink: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  position: relative;
  max-width: 100%;
  z-index: 3;
  width: 100%;
}
</style>