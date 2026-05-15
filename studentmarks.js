/*
ASSIGNMENT 2: Student Performance Dashboard
--------------------------------------------
Purpose: Practice array methods for analyzing student marks and generating grades.
Used in college result analysis systems.

Test Data:
const students = [
  { id: 1, name: "Ravi", marks: 78 },
  { id: 2, name: "Anjali", marks: 92 },
  { id: 3, name: "Kiran", marks: 35 },
  { id: 4, name: "Sneha", marks: 88 },
  { id: 5, name: "Arjun", marks: 40 }
];

Tasks:
    1. filter() students who passed (marks >= 40)
    2. map() to add a grade field
              >=90 -> A
              >=75 -> B
              >=60 -> C
              else -> D

   3. reduce() to calculate average marks
   4. find() the student who scored 92
   5. findIndex() of student "Kiran"
*/


// Sample student data with id, name, and marks
const students = [
  { id: 1, name: "Ravi", marks: 78 },
  { id: 2, name: "Anjali", marks: 92 },
  { id: 3, name: "Kiran", marks: 35 },
  { id: 4, name: "Sneha", marks: 88 },
  { id: 5, name: "Arjun", marks: 40 }
];

// Task 1: Filter - Get only students who passed (marks >= 40)
// Returns array of students with marks greater than or equal to 40
let res1=students.filter((element)=>element.marks>=40)
console.log(res1)


// Task 2: Map - Assign letter grades based on marks
// >=90 = A, >=75 = B, >=60 = C, else = D
// Creates a new array with just the grades
let res2=students.map(element=>{
    let grade;  // Local variable to store the grade
    if(element.marks>=90) grade="A"
    else if(element.marks>=75) grade="B"
    else if(element.marks>=60) grade="C"
    else grade="D"
    return grade;  // Return the assigned grade
})
console.log(res2)


// Task 3: Reduce - Calculate average marks of all students
// First, sum all marks, then divide by number of students
let res3=students.reduce((accu,element)=>{
    accu+=element.marks;  // Add each student's marks to accumulator
    return accu;
},0)
res3=res3/students.length  // Calculate average by dividing total by count
console.log(res3)


// Task 4: Find - Find the student who scored 92 marks
// Returns the first student object with marks equal to 92
let res4=students.find((element)=>{
    return element.marks=="92"  // Using == for type coercion
})
console.log(res4)


// Task 5: FindIndex - Find the index position of student "Kiran"
// Returns the index of the student with name "Kiran"
let res5=students.findIndex((element)=>{
    return element.name=="Kiran"
})
console.log(res5)