<template>
    <div class="view-books-container">
      <h1>Library Books</h1>
      <button @click="fetchBooks">Show All</button>
      <button @click="orderByName">Order by Name</button>
      <button @click="filterByISBN">Filter ISBN > 1000</button>
  
      <ul>
        <li v-for="book in books" :key="book.id">
          {{ book.name }} (ISBN: {{ book.isbn }})
          <button @click="deleteBook(book.id)">Delete</button>
        </li>
      </ul>
    </div>
  </template>
  
  <script setup>
  import { ref } from "vue"
  import { collection, getDocs, query, orderBy, where, deleteDoc, doc } from "firebase/firestore"
  import db from "../firebase/init"
  
  const books = ref([])
  const booksRef = collection(db, "books")
  
  const fetchBooks = async () => {
    const snapshot = await getDocs(booksRef)
    books.value = snapshot.docs.map(d => ({ id: d.id, ...d.data() }))
  }
  
  const orderByName = async () => {
    const q = query(booksRef, orderBy("name", "asc"))
    const snapshot = await getDocs(q)
    books.value = snapshot.docs.map(d => ({ id: d.id, ...d.data() }))
  }
  
  const filterByISBN = async () => {
    const q = query(booksRef, where("isbn", ">", 1000))
    const snapshot = await getDocs(q)
    books.value = snapshot.docs.map(d => ({ id: d.id, ...d.data() }))
  }
  
  const deleteBook = async (id) => {
    await deleteDoc(doc(db, "books", id))
    alert("Deleted!")
    fetchBooks()
  }
  </script>
  
  <style scoped>
  .view-books-container {
    max-width: 600px;
    margin: 40px auto;
    text-align: center;
  }
  ul {
    list-style-type: none;
    padding: 0;
  }
  li {
    background: #f9f9f9;
    margin: 6px;
    padding: 10px;
    border-radius: 6px;
  }
  button {
    margin: 5px;
    padding: 6px 10px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }
  button:hover {
    background-color: #0056b3;
  }
  </style>
  