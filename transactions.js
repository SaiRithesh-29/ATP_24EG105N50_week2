/*ASSIGNMENT 5: Bank Transaction Analyzer
-------------------------------------------
Purpose: Practice array methods for analyzing bank statements and transactions.
Used in banking and finance applications.

Test data:
const transactions = [
  { id: 1, type: "credit", amount: 5000 },
  { id: 2, type: "debit", amount: 2000 },
  { id: 3, type: "credit", amount: 10000 },
  { id: 4, type: "debit", amount: 3000 }
];


Tasks:
    1. filter() all credit transactions
    2. map() to extract only transaction amounts
    3. reduce() to calculate final account balance
    4. find() the first debit transaction
    5. findIndex() of transaction with amount 10000
*/


// Sample bank transaction data with id, type (credit/debit), and amount
const transactions = [
  { id: 1, type: "credit", amount: 5000 },
  { id: 2, type: "debit", amount: 2000 },
  { id: 3, type: "credit", amount: 10000 },
  { id: 4, type: "debit", amount: 3000 }
];

// Task 1: Filter - Get all credit (deposit) transactions
let res1=transactions.filter((element)=>element.type=="credit")
console.log(res1)

// Task 2: Map - Extract only the amount values into a new array
let res2=transactions.map((element)=>element.amount)
console.log(res2)

// Task 3: Reduce - Calculate total balance (sum of all amounts)
// Note: For actual balance, credits should be added and debits subtracted
let res3=transactions.reduce((accu,ele)=>accu+ele.amount,0)
console.log(res3)

// Task 4: Find - Find the first debit transaction
let res4=transactions.find((element)=>element.type=="debit")
console.log(res4)

// Task 5: FindIndex - Find index of transaction with amount 10000
let res5=transactions.findIndex((element)=>element.amount==10000)
console.log(res5)