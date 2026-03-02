// Angel Gabriel Barrera Rangel ST: 5043
// Exercise 1
// Create an empty array and populate it with numbers from 1 to 20 using a while loop.
const numbersArray = []; // Create an empty array to store the numbers
let number = 1; // Initialize a variable to keep track of the current number, starting at 1
while (number <= 20) { // Continue the loop until the number exceeds 20
    numbersArray.push(number);  // Add the current number to the array
    number++;  // Increment the number by 1 for the next iteration
}
console.log(numbersArray); // Output the populated array to the console, which should contain numbers from 1 to 20

