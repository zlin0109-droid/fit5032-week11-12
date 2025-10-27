<template>
  <div class="container">
    <header class="flex justify-content-center py-3">
      <ul class="nav nav-pills">
        <li class="nav-item"><router-link to="/" class="nav-link active">Home</router-link></li>
        <li class="nav-item"><router-link to="/about" class="nav-link active">About</router-link></li>
        <li class="nav-item"><router-link to="/accessdenied" class="nav-link active">Access Denied</router-link></li>
        <li class="nav-item"><router-link to="/FireLogin" class="nav-link active">Firebase Login</router-link></li>
        <li class="nav-item"><router-link to="/FireRegister" class="nav-link active">Register</router-link></li>
        <li class="nav-item"><router-link to="/addbook" class="nav-link active">Add Book</router-link></li>
        <li class="nav-item"><router-link to="/viewbooks" class="nav-link active">View Books</router-link></li>
        <li class="nav-item"><router-link to="/GetBookCount" class="nav-link active">Get Book Count</router-link></li>
        <li class="nav-item"><router-link to="/CountBookAPI" class="nav-link active">Count Book API</router-link></li>
        <li class="nav-item"><router-link to="/WeatherView" class="nav-link active">Weather App</router-link></li>
      </ul>
    </header>
  </div>
</template>

<style scoped>
.container {
  background-color: #f8f9fa;
}
.nav-pills {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}
.nav-link {
  color: #007bff;
  font-weight: 500;
}
.nav-link:hover {
  color: #0056b3;
  text-decoration: underline;
}
</style>
