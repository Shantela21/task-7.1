// Arrays
let fruits: string[] = ["apple", "banana", "orange", "grape", "mango"];

function logFruitsUppercase(): void {
  fruits.forEach(fruit => console.log(fruit.toUpperCase()));
}
logFruitsUppercase();

// Objects
let course = {
  title: "TypeScript Basics",
  duration: 6,
  isActive: true
};

function describeCourse(c: {title: string, duration: number, isActive: boolean}): string {
  return `Course: ${c.title}, Duration: ${c.duration} weeks, Active: ${c.isActive}`;
}
console.log(describeCourse(course));

// Interfaces & Arrays of Objects
interface Book {
  title: string;
  author: string;
  year: number;
}

let books: Book[] = [
  {title: "Learning Typescript", author: "Snenhlahla Magubane", year: 2008},
  {title: "Kaos", author: "Caiiro", year: 2024},
  {title: "Prayer for Rain", author: "Black Motion", year: 2019}
];

function printBookTitles(b: Book[]): void {
  b.forEach(book => console.log(book.title));
}
printBookTitles(books);

// Functions 
function addNumbers(a: number, b: number): number {
  return a + b;
}
console.log(addNumbers(5, 7));

function greet(name: string): string {
  return `Hello, ${name}!`;
}
console.log(greet("Shantela"));

// DOM Access & Type Casting
const input = document.getElementById("nameInput") as HTMLInputElement;
const button = document.getElementById("greetBtn") as HTMLButtonElement;
const output = document.getElementById("output") as HTMLParagraphElement;

button.addEventListener("click", () => {
  if (input.value.trim() !== "") {
    output.textContent = `Hello, ${input.value}!`;
  } else {
    output.textContent = "Please enter your name.";
  }
});
