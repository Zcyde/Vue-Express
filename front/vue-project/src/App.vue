<template>
  <div>
    <header class="header">
      <h1> Fast & Furious Franchise</h1>
    </header>

    <main class="movies-container">
      <!-- Loop through movies -->
      <div v-for="movie in movies" :key="movie.id" class="movie-card">
        <!-- ✅ Poster image from backend -->
        <img :src="movie.poster" :alt="movie.name" class="poster" />

        <!-- Movie title -->
        <h3>{{ movie.name }}</h3>
      </div>
    </main>

    <footer class="footer">
      <p>&copy; 2025 Fast & Furious</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: "App",
  data() {
    return {
      movies: []
    }
  },
  async created() {
    try {
      const res = await fetch("http://localhost:3000/api/movies");
      this.movies = await res.json(); // ✅ will include poster field
    } catch (err) {
      console.error("Error fetching movies:", err);
    }
  }
}
</script>

<style src="/src/styles.css"></style>
