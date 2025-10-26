<template>
    <div class="add-book-container">
      <h1>Add a New Book</h1>
      <form @submit.prevent="addBook">
        <label>ISBN:</label>
        <input type="number" v-model="isbn" required />
        <label>Book Name:</label>
        <input type="text" v-model="name" required />
        <button type="submit">Add Book</button>
      </form>
    </div>
  </template>
  
  <script setup>
  import { ref } from "vue"
  import { collection, addDoc } from "firebase/firestore"
  import db from "../firebase/init"
  
  const isbn = ref("")
  const name = ref("")
  
  const addBook = async () => {
    await addDoc(collection(db, "books"), {
      isbn: Number(isbn.value),
      name: name.value
    })
    alert("Book added successfully!")
    isbn.value = ""
    name.value = ""
  }
  </script>
  
  <style scoped>
  .add-book-container {
    max-width: 400px;
    margin: 60px auto;
    padding: 20px;
    text-align: center;
    border-radius: 10px;
    border: 1px solid #ccc;
  }
  input {
    margin: 6px;
    width: 90%;
    padding: 8px;
  }
  button {
    margin-top: 10px;
    background: #007bff;
    color: white;
    border: none;
    padding: 10px 15px;
    border-radius: 6px;
  }
  </style>
  