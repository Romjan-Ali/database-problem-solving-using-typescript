// ============================================
// Task 1: Array Filtering and Mapping
// ============================================
interface Person {
  name: string;
  age: number;
  gender: 'male' | 'female';
}

function filterAndMapMales(people: Person[]): string[] {
  return people
    .filter(person => person.gender === 'male')
    .map(person => person.name);
}

const people: Person[] = [
  { name: 'Alice', age: 25, gender: 'female' },
  { name: 'Bob', age: 30, gender: 'male' },
  { name: 'Charlie', age: 35, gender: 'male' },
  { name: 'Diana', age: 28, gender: 'female' },
  { name: 'Edward', age: 40, gender: 'male' }
];

console.log('Task 1 - Male Names:', filterAndMapMales(people));

// ============================================
// Task 2: Object Manipulation
// ============================================
interface Book {
  title: string;
  author: string;
  year: number;
}

function getBookTitles(books: Book[]): string[] {
  return books.map(book => book.title);
}

const books: Book[] = [
  { title: '1984', author: 'George Orwell', year: 1949 },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 },
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925 }
];

console.log('Task 2 - Book Titles:', getBookTitles(books));

// ============================================
// Task 3: Function Composition
// ============================================
const square = (n: number): number => n * n;
const double = (n: number): number => n * 2;
const addFive = (n: number): number => n + 5;

function composedFunction(n: number): number {
  return addFive(double(square(n)));
}

console.log('Task 3 - Composed Function (3):', composedFunction(3)); // (3^2 * 2) + 5 = 23

// ============================================
// Task 4: Sorting Objects
// ============================================
interface Car {
  make: string;
  model: string;
  year: number;
}

function sortCarsByYear(cars: Car[]): Car[] {
  return [...cars].sort((a, b) => a.year - b.year);
}

const cars: Car[] = [
  { make: 'Toyota', model: 'Camry', year: 2015 },
  { make: 'Honda', model: 'Accord', year: 2012 },
  { make: 'Ford', model: 'Mustang', year: 2020 },
  { make: 'Tesla', model: 'Model 3', year: 2018 }
];

console.log('Task 4 - Sorted Cars:', sortCarsByYear(cars));

// ============================================
// Task 5: Find and Modify
// ============================================
function findAndModifyAge(people: Person[], name: string, newAge: number): Person[] {
  const person = people.find(p => p.name === name);
  if (person) {
    person.age = newAge;
  }
  return people;
}

const peopleToModify: Person[] = [
  { name: 'Alice', age: 25, gender: 'female' },
  { name: 'Bob', age: 30, gender: 'male' },
  { name: 'Charlie', age: 35, gender: 'male' }
];

console.log('Task 5 - Modified Array:', findAndModifyAge(peopleToModify, 'Bob', 31));

// ============================================
// Task 6: Array Reduction
// ============================================
function sumEvenNumbers(numbers: number[]): number {
  return numbers.reduce((sum, num) => num % 2 === 0 ? sum + num : sum, 0);
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log('Task 6 - Sum of Even Numbers:', sumEvenNumbers(numbers)); // 30

// ============================================
// Task 7: Leap Year Checker
// ============================================
function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

console.log('Task 7 - Is 2024 a leap year?', isLeapYear(2024)); // true
console.log('Task 7 - Is 2025 a leap year?', isLeapYear(2025)); // false
console.log('Task 7 - Is 2000 a leap year?', isLeapYear(2000)); // true
console.log('Task 7 - Is 1900 a leap year?', isLeapYear(1900)); // false

// ============================================
// Task 8: Unique Values
// ============================================
function getUniqueNumbers(numbers: number[]): number[] {
  return [...new Set(numbers)];
}

const numbersWithDuplicates = [1, 2, 3, 2, 4, 5, 3, 6, 1, 7];
console.log('Task 8 - Unique Numbers:', getUniqueNumbers(numbersWithDuplicates));

// ============================================
// Task 9: Advanced Sorting
// ============================================
interface Student {
  name: string;
  grades: number[];
}

function sortStudentsByAverageGrade(students: Student[]): Student[] {
  return [...students].sort((a, b) => {
    const avgA = a.grades.reduce((sum, g) => sum + g, 0) / a.grades.length;
    const avgB = b.grades.reduce((sum, g) => sum + g, 0) / b.grades.length;
    return avgB - avgA; // Descending order
  });
}

const students: Student[] = [
  { name: 'Alice', grades: [85, 90, 92] },
  { name: 'Bob', grades: [78, 82, 80] },
  { name: 'Charlie', grades: [95, 98, 96] },
  { name: 'Diana', grades: [88, 85, 90] }
];

console.log('Task 9 - Sorted Students:', sortStudentsByAverageGrade(students));

// ============================================
// Task 10: Functional Programming - Reduce
// ============================================
interface Product {
  quantity: number;
  price: number;
}

function calculateTotalValue(products: Product[]): number {
  return products.reduce((total, product) => total + (product.quantity * product.price), 0);
}

const products: Product[] = [
  { quantity: 2, price: 10.5 },
  { quantity: 3, price: 15.0 },
  { quantity: 1, price: 25.75 },
  { quantity: 5, price: 8.0 }
];

console.log('Task 10 - Total Value:', calculateTotalValue(products)); // 111.75