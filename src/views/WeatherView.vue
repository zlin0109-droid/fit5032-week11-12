<template>
    <div class="weather-container">
      <h1>WEATHER APP</h1>
  
      
      <input
        v-model="city"
        type="text"
        placeholder="Enter city name"
      />
      <button @click="searchByCity">Search</button>
  
      
      <div v-if="weatherData" class="weather-result">
        <h2>{{ weatherData.name }}, {{ weatherData.sys.country }}</h2>
        <img :src="iconUrl" alt="Weather Icon" />
        <p>{{ temperature }} °C</p>
        <p>{{ weatherData.weather[0].description }}</p>
      </div>
  
      
      <p v-if="error" style="color:red;">Error fetching weather data.</p>
    </div>
  </template>
  
  <script setup>
  import { ref, computed } from "vue"
  import axios from "axios"
  
  
  const apikey = "d4eb2bbc4824790fb397b3811dbed42e"
  
  
  const city = ref("")
  const weatherData = ref(null)
  const error = ref(false)
  
  
  const temperature = computed(() =>
    weatherData.value ? weatherData.value.main.temp.toFixed(2) : ""
  )
  
  
  const iconUrl = computed(() =>
    weatherData.value
      ? `http://openweathermap.org/img/wn/${weatherData.value.weather[0].icon}@2x.png`
      : ""
  )
  
  
  const searchByCity = async () => {
    if (!city.value) return
    try {
      // 👇 默认查询澳大利亚城市（加上 ,AU）
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city.value},AU&appid=${apikey}&units=metric`
      const res = await axios.get(url)
      weatherData.value = res.data
      error.value = false
    } catch (err) {
      console.error("Error fetching weather:", err)
      error.value = true
    }
  }
  </script>
  
  <style scoped>
  .weather-container {
    text-align: center;
    margin-top: 80px;
  }
  input {
    padding: 8px;
    margin-right: 8px;
    border: 1px solid #ccc;
    border-radius: 5px;
  }
  .weather-result {
    margin-top: 20px;
  }
  button {
    background: #007bff;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
  }
  button:hover {
    background: #0056b3;
  }
  </style>
  