/*
ASSIGNMENT 4: Movie Streaming Platform
---------------------------------------
Purpose: Practice array methods for building a movie recommendation system.
Used in streaming platform applications.

Test data:
const movies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { id: 2, title: "Joker", genre: "Drama", rating: 8.4 },
  { id: 3, title: "Avengers", genre: "Action", rating: 8.0 },
  { id: 4, title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
];


Tasks:
    1. filter() only "Sci-Fi" movies
    2. map() to return: "Inception (8.8)" format

    3. reduce() to find average movie rating
    4. find() movie "Joker"
    5. findIndex() of "Avengers"
*/


// Sample movie data with id, title, genre, and rating
const movies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { id: 2, title: "Joker", genre: "Drama", rating: 8.4 },
  { id: 3, title: "Avengers", genre: "Action", rating: 8.0 },
  { id: 4, title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
];

// Task 1: Filter - Get only Sci-Fi genre movies
let res1=movies.filter((element)=>element.genre=="Sci-Fi")
// console.log(res1)

// Task 2: Map - Create formatted strings with title and rating
let res2=movies.map((element)=>element.title+element.rating)
console.log(res2)

// Task 3: Reduce - Calculate average rating across all movies
// Note: To get actual average, divide by movies.length
let res3=movies.reduce((accu,element)=>accu+element.rating,0)
// console.log(res3/movies.length)

// Task 4: Find - Find the movie with title "Joker"
let res4=movies.find((element)=>element.title=="Joker")
// console.log(res4)

// Task 5: FindIndex - Find the index position of "Avengers"
let res5=movies.findIndex((element)=>element.title=="Avengers")
// console.log(res5)