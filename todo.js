
/*
Todo Application - Task Management
------------------------------------
Purpose: Manage tasks with validation using imported validator functions.
Features: Add tasks, retrieve all tasks, mark tasks as complete.
*/

// Import validation functions from validator module
import { validateTitle,validatePriority,validateDueDate } from "./validator.js";

// Array to store all tasks
const tasks = [];

/**
 * Add a new task to the task list
 * @param {string} title - Task title
 * @param {string} priority - Task priority (low, medium, high)
 * @param {string} duedate - Due date in YYYY-MM-DD format
 * @returns {boolean|string} - True if added, "invalid input" if validation fails
 */
function addTask(title,property,duedate){
    // Note: Parameter names differ from what validator expects (property vs priority, duedate vs date)
    if(validateTitle(title) && validatePriority(priority) && validateDueDate(date)){
      tasks.push({title,priority,dueDate})
      return true;
    }
    else{
        return "invalid input"
    }
}

/**
 * Get all tasks from the task list
 * @returns {Array} - Array of all tasks
 */
function getAllTasks(){
    return tasks
}

/**
 * Mark a task as complete (placeholder function)
 * @param {number} taskId - ID of the task to complete
 */
function completeTask(){

}

// Export functions for use in other modules
export {addTask,getAllTasks};