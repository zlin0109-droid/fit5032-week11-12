<template>
    <div class="count-container">
      <h1>Book Counter</h1>
      <button @click="getCount">Get Book Count</button>
      <p v-if="count !== null">Total number of books: {{ count }}</p>
      <p v-else-if="error">Error fetching count</p>
    </div>
  </template>
  
  <script setup>
  import { ref } from "vue"
  import axios from "axios"
  
  const count = ref(null)
  const error = ref(false)
  
  const getCount = async () => {
    try {
      const functionURL = "https://getbookscount-ooifgftlwq-ts.a.run.app";
      const res = await axios.get(functionURL)
      count.value = res.data
      error.value = false
    } catch (err) {
      console.error("Error fetching count:", err)
      error.value = true
    }
  }
  </script>
  
  <style scoped>
  .count-container {
    text-align: center;
    margin-top: 80px;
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
  