<script setup></script>

<template>
  <h1>Films</h1>

  <nav>
    <RouterLink to="/">Home  </RouterLink>
    <RouterLink to="/detail/1">  About</RouterLink>
  </nav>

  <main>
    <RouterView />
  </main>
  
</template>

<style scoped>
nav a{
  display: block; 
}
</style>
 