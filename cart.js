/*
ASSIGNMENT 1: Shopping Cart Summary
-----------------------------------
Purpose: Practice JavaScript array methods (filter, map, reduce, find, findIndex)
for building an e-commerce shopping cart system.

Test Data:
const cart = [
  { id: 101, name: "Laptop", price: 60000, quantity: 1, inStock: true },
  { id: 102, name: "Mouse", price: 800, quantity: 2, inStock: true },
  { id: 103, name: "Keyboard", price: 1500, quantity: 1, inStock: false },
  { id: 104, name: "Monitor", price: 12000, quantity: 1, inStock: true }
];

Tasks:
    1. Use filter() to get only inStock products
    2. Use map() to create a new array with:  { name, totalPrice }
    3. Use reduce() to calculate grand total cart value
    4. Use find() to get details of "Mouse"
    5. Use findIndex() to find the position of "Keyboard"
*/


// Sample cart data with products containing id, name, price, quantity, and stock status
const cart = [
  { id: 101, name: "Laptop", price: 60000, quantity: 1, inStock: true },
  { id: 102, name: "Mouse", price: 800, quantity: 2, inStock: true },
  { id: 103, name: "Keyboard", price: 1500, quantity: 1, inStock: false },
  { id: 104, name: "Monitor", price: 12000, quantity: 1, inStock: true }
];


// Task 1: Filter - Get only products that are in stock
// filter() creates a new array with elements that pass the test
let res1=cart.filter((element)=>element.inStock)
console.log(res1)


// Task 2: Map - Transform each product into an object with name and totalPrice
// map() creates a new array by transforming each element
let res2=cart.map((element)=>{
  return{
    name:element.name,        // Keep the original name
    totalPrice:element.price*element.quantity  // Calculate price * quantity
  }
})
console.log(res2)


// Task 3: Reduce - Calculate the grand total of all items in cart
// reduce() reduces array to a single value by executing a reducer function
// Initial accumulator value is 0
let res3=cart.reduce((accu,ele)=>{
    return accu+(ele.price*ele.quantity)  // Add each item's total to accumulator
},0)
console.log(res3)


// Task 4: Find - Get details of the product named "Mouse"
// find() returns the first element that passes the test
let res4=cart.find((element)=>element.name=="Mouse")
console.log(res4)


// Task 5: FindIndex - Find the position/index of "Keyboard"
// findIndex() returns the index of the first element that passes the test
let res5=cart.findIndex((element)=>element.name=="Keyboard")
console.log(res5)