<template>
  <div class="api-container">
    <h1>Book Count API</h1>
    <pre v-if="bookCount">{{ bookCount }}</pre>
    <p v-if="error" style="color:red;">Error fetching book count</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import axios from "axios"

const bookCount = ref(null)
const error = ref(false)
const apiURL = "https://australia-southeast1-week7-zhiyuan.cloudfunctions.net/getBooksCount"

const getBookCountAPI = async () => {
  try {
    const res = await axios.get(apiURL)
    bookCount.value = JSON.stringify({ count: res.data }, null, 2)
    error.value = false
  } catch (err) {
    error.value = true
  }
}

onMounted(() => {
  getBookCountAPI()
})
</script>

<style scoped>
.api-container {
  text-align: center;
  margin-top: 80px;
}
pre {
  text-align: left;
  margin: 20px auto;
  width: 50%;
  background: #f8f9fa;
  padding: 10px;
  border-radius: 8px;
}
</style>
