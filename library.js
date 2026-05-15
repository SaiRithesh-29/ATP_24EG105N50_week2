/*
Library Management System
---------------------------
Purpose: Object-oriented programming practice with a Book class.
Features: borrowing, returning, book info, and long book detection.
*/

// Book class representing a library book with properties and methods
class Book{
    // Class properties
    title;
    author;
    pages;
    isAvailable;

    // Constructor to initialize a new Book instance
    // Parameters: title, author, pages, availability status
    constructor(title,author,pages,avail){
        this.title=title;
        this.author=author;
        this.pages=pages;
        this.isAvailable=true; // Books are available by default when added
    }

    // Method to borrow a book - sets availability to false
    borrow(){
        return this.isAvailable=false
    }

    // Method to return a book - sets availability to true
    returnBook(){
        return this.isAvailable=true
    }

    // Method to get formatted book information string
    getInfo(){
        return `the ${this.title} by ${this.author} (${this.pages})`
    }

    // Method to check if book is considered "long" (more than 300 pages)
    isLongBook(){
        if(this.pages>300){
            return true
        }
        else{
            return false
        }
    }
}

// Create three sample book instances
let book1=new Book("HarryPotter","Rowling",270,true)
let book2=new Book("1984","George",310,true)
let book3=new Book("The Hobbit","Tolkien",300,true)

// Display book information
console.log(book1.getInfo())
console.log(book2.getInfo())
console.log(book3.getInfo())

// Borrow books (mark as unavailable)
console.log(book1.borrow())
console.log(book3.borrow())

// Return a book (mark as available)
console.log(book1.returnBook())

// Check which books are considered "long" (over 300 pages)
console.log(book1.isLongBook())
console.log(book2.isLongBook())
console.log(book3.isLongBook())

// Check and display availability status for each book
if(book1.isAvailable)
{
    console.log("book available")
}
else{
    console.log("book not available")
}
if(book2.isAvailable)
{
    console.log("book available")
}
else{
    console.log("book available")
}

if(book3.isAvailable)
{
    console.log("book available")
}
else{
    console.log("book available")
}