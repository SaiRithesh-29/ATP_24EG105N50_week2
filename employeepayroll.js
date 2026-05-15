/*
ASSIGNMENT 3: Employee Payroll Processor
------------------------------------------
Purpose: Practice array methods for HR salary processing and department filtering.
Used in company payroll systems.

Test data:
const employees = [
  { id: 201, name: "Amit", salary: 45000, department: "IT" },
  { id: 202, name: "Neha", salary: 60000, department: "HR" },
  { id: 203, name: "Rahul", salary: 75000, department: "IT" },
  { id: 204, name: "Pooja", salary: 30000, department: "Sales" }
];

Tasks:
    1. filter() employees from IT department
    2. map() to add: netSalary = salary + 10% bonus

    3. reduce() to calculate total salary payout
    4. find() employee with salary 30000
    5. findIndex() of employee "Neha"
*/


// Sample employee data with id, name, salary, and department
const employees = [
  { id: 201, name: "Amit", salary: 45000, department: "IT" },
  { id: 202, name: "Neha", salary: 60000, department: "HR" },
  { id: 203, name: "Rahul", salary: 75000, department: "IT" },
  { id: 204, name: "Pooja", salary: 30000, department: "Sales" }
];

// Task 1: Filter - Get employees from IT department
// Returns only employees whose department is "IT"
let res1=employees.filter((element)=>element.department=="IT")
console.log(res1)


// Task 2: Map - Calculate net salary with 10% bonus
// Note: Code uses 0.5 (50%) which appears to be a typo for 0.1 (10%)
// Creates a new array with calculated net salaries
let res2=employees.map((element)=>{
    let netsalary=element.salary*0.5+element.salary  // salary + 50% bonus
    return netsalary
})
console.log(res2)


// Task 3: Reduce - Calculate total salary payout for all employees
// Accumulates all employee salaries into a single sum
let res3=employees.reduce((accu,ele)=>accu+ele.salary,0)
console.log(res3)


// Task 4: Find - Find employee with salary 30000
// Returns the first employee who has salary equal to 30000
let res4=employees.find((element)=>element.salary==30000)
console.log(res4)


// Task 5: FindIndex - Find index position of employee "Neha"
// Returns the index of the employee named "Neha"
let res5=employees.findIndex((element)=>element.name=="Neha")
console.log(res5)