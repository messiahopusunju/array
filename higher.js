// // // Understanding HOF's

// // //types of HOF's
// // 1. forEach() It executes a function once for every array element in an array
// 2. map() Creates a mew array by transforming every element in an existing array
// 3. filter()Creates a new array containing only elements that satisfy a specified condition
// 4. reduce()combines all array elements into a single accumulated value
// 5. find() returns the first element that satisfies a specific condition 
// 6. findIndex()returns the index of the first element that satisfies a specified condition
// 7. some() checks wheather at least one element satisfies a specified condition. Returns true or false
// 8. every() Checks weather all elements satisfies a aspecified condition. Returns true or false
// 9. sort()Arranges array elements in a specified order
// 10. flatMap()Transforms each element, and flattens the resulting arrays into a single arrray.

//Examples of each
//A. forEach
//  1. Given an array of numbers [10,20,30,40,50], use forEach to print each number multiplied by 2

// let numbers = [10, 20, 30, 40, 50];

// numbers.forEach(num => {
//     console.log(num * 2);
// });

//  2 Print Welcome alongside each name

// let names = ["John", "Peter", "Mary", "James"];

// names.forEach(name => {
//     console.log(Welcome ${name});
// });


// B. map()

// Question 1: Find the square of each number.

// let number  = [2, 4, 6, 8, 10];

// let result = numbers.map(num => num ** 2);

// console.log(result);

// // Question 2: Increase each price by 10%.

// let prices = [1000, 2000, 3000, 4000];

// let result = prices.map(price => price * 1.1);

// console.log(result);

// C. filter()

// // Question 1: Return numbers divisible by 5.

// let numbers = [12, 15, 20, 25, 30, 35, 40];

// let result = numbers.filter(num => num % 5 === 0);

// console.log(result);

// Question 2: Return numbers greater than 20.

// let numbers = [5, 12, 18, 23, 30, 45, 50];

// let result = numbers.filter(num => num > 20);

// console.log(result);

// D. reduce()

// Question 1: Calculate the sum of all numbers.

// let numbers = [10, 20, 30, 40, 50];

// let result = numbers.reduce((acc, num) => acc + num, 0);

// console.log(result);

// Question 2: Calculate the product of all numbers.

// let numbers = [5, 10, 15, 20, 25];

// let result = numbers.reduce((acc, num) => acc * num, 1);

// console.log(result);

// E. find()

// Question 1: Find the first number greater than 15.

// let numbers = [4, 8, 12, 16, 20, 25];

// let result = numbers.find(num => num > 15);

// console.log(result);

// Question 2: Find the first number divisible by both 2 and 3.

// let numbers = [3, 7, 11, 14, 19, 22];

// let result = numbers.find(num => num % 2 === 0 && num % 3 === 0);

// console.log(result);

// F. findIndex()

// Question 1: Find the position of the first number greater than 20.

// let numbers = [10, 15, 20, 25, 30];

// let result = numbers.findIndex(num => num > 20);

// console.log(result);

// Question 2: Find the position of the first even number.

// let numbers = [5, 9, 13, 18, 22, 27];

// let result = numbers.findIndex(num => num % 2 === 0);

// console.log(result);

// G. some()

// Question 1: Check whether at least one number is even.

// let numbers = [3, 5, 7, 9, 12];

// let result = numbers.some(num => num % 2 === 0);

// console.log(result);

// Question 2: Check whether at least one number is greater than 45.

// let numbers = [10, 20, 30, 40, 50];

// let result = numbers.some(num => num > 45);

// console.log(result);

// H. every()

// Question 1: Check whether all numbers are greater than 5.

// let numbers = [10, 20, 30, 40, 50];

// let result = numbers.every(num => num > 5);

// console.log(result);


// Question 2: Check whether all numbers are divisible by 6.

// let numbers = [12, 18, 24, 30, 35];

// let result = numbers.every(num => num % 6 === 0);

// console.log(result);


// I. sort()

// Question 1: Arrange numbers in ascending order.

// let numbers = [45, 12, 89, 23, 5, 67];

// let result = numbers.sort((a, b) => a - b);

// console.log(result);

// Question 2: Arrange numbers in descending order.

// let numbers = [10, 50, 20, 80, 30, 60];

// let result = numbers.sort((a, b) => b - a);

// console.log(result);

// J. flatMap()

// Question 1: Return each number alongside its square.

// let numbers = [1, 2, 3, 4];

// let result = numbers.flatMap(num => [num, num ** 2]);

// console.log(result);

// Question 2: Multiply each number by 2 and 3.

// let numbers = [2, 4, 6];

// let result = numbers.flatMap(num => [num * 2, num * 3]);

// console.log(result);

                                    // MORE QUESTIONS
// 1. forEach() — 10 QUESTIONS AND ANSWERS
// Question 1: Numerical
// Given [5, 10, 15, 20, 25], print each number multiplied by 3.

// Answer:

// let numbers = [5, 10, 15, 20, 25];

// numbers.forEach(num => {
//     console.log(num * 3);
// });

// Question 2: True or False
// Given [2, 4, 6, 8, 10], check whether every number is even.

// Answer:

// let numbers = [2, 4, 6, 8, 10];

// let result = true;

// numbers.forEach(num => {
//     if (num % 2 !== 0) {
//         result = false;
//     }
// });

// console.log(result);

// Question 3: Numerical

// Given [100, 200, 300, 400], print each number divided by 10.

// Answer:

// let numbers = [100, 200, 300, 400];

// numbers.forEach(num => console.log(num / 10));

// Question 4: True or False
// Given [10, 15, 20, 25, 30], check whether at least one number is greater than 25.

// Answer:

// let numbers = [10, 15, 20, 25, 30];

// let result = false;

// numbers.forEach(num => {
//     if (num > 25) {
//         result = true;
//     }
// });

// console.log(result);

// Question 5: Numerical
// Given ["John", "Mary", "Peter", "James"], print each name in uppercase.

// Answer:

// let names = ["John", "Mary", "Peter", "James"];

// names.forEach(name => {
//     console.log(name.toUpperCase());
// });

// Question 6: Numerical
// Given [3, 6, 9, 12, 15], print the square of each number.
// Answer:
// let numbers = [3, 6, 9, 12, 15];

// numbers.forEach(num => {
//     console.log(num ** 2);
// });

// Question 7: True or False
// Given [12, 18, 24, 30], check whether all numbers are divisible by 6.

// Answer:

// let numbers = [12, 18, 24, 30];

// let result = true;

// numbers.forEach(num => {
//     if (num % 6 !== 0) {
//         result = false;
//     }
// });

// console.log(result);

// Question 8: Numerical
// Given [20, 40, 60, 80], add 5 to every number and print the result.

// Answer:

// let numbers = [20, 40, 60, 80];

// numbers.forEach(num => {
//     console.log(num + 5);
// });

// Question 9: True or False
// Given [11, 13, 15, 17, 19], check whether every number is odd.

// Answer:

// let numbers = [11, 13, 15, 17, 19];

// let result = true;

// numbers.forEach(num => {
//     if (num % 2 === 0) {
//         result = false;
//     }
// });

// console.log(result);

// Question 10: Numerical
// Given [5, 10, 15, 20, 25], calculate the total sum using forEach().

// Answer:

// let numbers = [5, 10, 15, 20, 25];

// let total = 0;

// numbers.forEach(num => {
//     total += num;
// });

// console.log(total);

// 2. map() — 10 QUESTIONS AND ANSWERS

// Question 1: Numerical
// Given [2, 4, 6, 8, 10], return a new array containing the square of every number.

// Answer:

// let numbers = [2, 4, 6, 8, 10];

// let result = numbers.map(num => num ** 2);

// console.log(result);

// Question 2: Numerical
// Given [5, 10, 15, 20, 25], multiply every number by 5.

// Answer

// let numbers = [5, 10, 15, 20, 25];

// let result = numbers.map(num => num * 5);

// console.log(result);

// Question 3: True or False
// Given [2, 4, 6, 8], add 5 to each number using map(). Check whether every resulting number is greater than 5.

// Answer

// let numbers = [2, 4, 6, 8];

// let result = numbers.map(num => num + 5)
//     .every(num => num > 5);

// console.log(result);

// Question 4: Numerical
// Given [1000, 2000, 3000, 4000], increase every price by 15%.
// Answer
// let prices = [1000, 2000, 3000, 4000];

// let result = prices.map(price => price * 1.15);

// console.log(result);

// Question 5: Numerical
// Given [10, 20, 30, 40, 50], divide every number by 2.

// Answer

// let numbers = [10, 20, 30, 40, 50];

// let result = numbers.map(num => num / 2);

// console.log(result);

// Question 6: True or False
// Given [3, 5, 7, 9], check whether every squared number is greater than 20.
// Answer
// let numbers = [3, 5, 7, 9];

// let result = numbers.map(num => num ** 2)
//     .every(num => num > 20);

// console.log(result);

// Question 7: Numerical
// Given [1, 2, 3, 4, 5], return the cube of every number.
// Answer
// let numbers = [1, 2, 3, 4, 5];

// let result = numbers.map(num => num ** 3);

// console.log(result);

// Question 8: Numerical
// Given [15, 25, 35, 45], subtract 5 from every number.
// Answer
// let numbers = [15, 25, 35, 45];

// let result = numbers.map(num => num - 5);

// console.log(result);

// Question 9: True or False
// Given [2, 4, 6, 8], check whether every number multiplied by 2 is divisible by 4.
// Answer
// let numbers = [2, 4, 6, 8];

// let result = numbers.map(num => num * 2)
//     .every(num => num % 4 === 0);

// console.log(result);

// Question 10: Numerical
// Given [10, 15, 20, 25, 30], add 100 to every number.
// Answer
// let numbers = [10, 15, 20, 25, 30];

// let result = numbers.map(num => num + 100);

// console.log(result);


// 3. filter() — 10 QUESTIONS AND ANSWERS
// Question 1: Numerical
// Given [5, 10, 15, 20, 25, 30, 35], return numbers greater than 20.

// Answer

// let numbers = [5, 10, 15, 20, 25, 30, 35];

// let result = numbers.filter(num => num > 20);

// console.log(result);


// Question 2: True or False
// Given [2, 4, 6, 8, 10], check whether the filtered array of even numbers contains at least one element.

// Answer

// let numbers = [2, 4, 6, 8, 10];

// let result = numbers
//     .filter(num => num % 2 === 0)
//     .length > 0;

// console.log(result);

// Question 3: Numerical
// Given [11, 14, 17, 20, 23, 26, 29], return only even numbers.

// Answer

// let numbers = [11, 14, 17, 20, 23, 26, 29];

// let result = numbers.filter(num => num % 2 === 0);

// console.log(result);

// Question 4: Numerical
// Given [100, 250, 300, 450, 500, 650], return numbers greater than or equal to 300.

// Answer

// let numbers = [100, 250, 300, 450, 500, 650];

// let result = numbers.filter(num => num >= 300);

// console.log(result);

// Question 5: True or False
// Given [3, 6, 9, 12, 15], filter numbers greater than 10 and check whether every remaining number is divisible by 3.

// Answer

// let numbers = [3, 6, 9, 12, 15];

// let result = numbers
//     .filter(num => num > 10)
//     .every(num => num % 3 === 0);

// console.log(result);

// Question 6: Numerical
// Given [12, 15, 18, 21, 24, 27, 30], return numbers divisible by both 2 and 3.

// Answer

// let numbers = [12, 15, 18, 21, 24, 27, 30];

// let result = numbers.filter(num =>
//     num % 2 === 0 && num % 3 === 0
// );

// console.log(result);

// Question 7: Numerical
// Given [5, 10, 15, 20, 25, 30], remove all numbers below 15.

// Answer

// let numbers = [5, 10, 15, 20, 25, 30];

// let result = numbers.filter(num => num >= 15);

// console.log(result);

// Question 8: True or False
// Given [10, 20, 30, 40, 50], check whether the filtered array containing numbers greater than 60 is empty.

// Answer

// let numbers = [10, 20, 30, 40, 50];

// let result = numbers.filter(num => num > 60).length === 0;

// console.log(result);

// Question 9: Numerical
// Given [7, 14, 21, 28, 35, 42], return numbers divisible by 7 and greater than 20.

// Answer

// let numbers = [7, 14, 21, 28, 35, 42];

// let result = numbers.filter(num =>
//     num % 7 === 0 && num > 20
// );

// console.log(result);


// Question 10: Numerical
// Given [45, 12, 67, 23, 89, 10, 56], return numbers below 50.

// Answer

// let numbers = [45, 12, 67, 23, 89, 10, 56];

// let result = numbers.filter(num => num < 50);

// console.log(result);

// 4. reduce() — 10 QUESTIONS AND ANSWERS
// Question 1: Numerical
// Given [10, 20, 30, 40, 50], calculate the total sum.

// Answer

// let numbers = [10, 20, 30, 40, 50];

// let result = numbers.reduce((acc, num) => acc + num, 0);

// console.log(result);


// Question 2: Numerical
// Given [2, 3, 4, 5], calculate the product of all numbers.

// Answer

// let numbers = [2, 3, 4, 5];

// let result = numbers.reduce((acc, num) => acc * num, 1);

// console.log(result);


// Question 3: True or False
// Given [10, 20, 30, 40], check whether the total sum is greater than 90.

// Answer

// let numbers = [10, 20, 30, 40];

// let result = numbers.reduce((acc, num) => acc + num, 0) > 90;

// console.log(result);


// Question 4: Numerical
// Given [100, 200, 300, 400], calculate the total sum and subtract 200.

// Answer

// let numbers = [100, 200, 300, 400];

// let result = numbers.reduce((acc, num) => acc + num, 0) - 200;

// console.log(result);

// Question 5: Numerical
// Given [5, 10, 15, 20, 25], calculate the average.

// Answer

// let numbers = [5, 10, 15, 20, 25];

// let total = numbers.reduce((acc, num) => acc + num, 0);

// let average = total / numbers.length;

// console.log(average);

// Question 6: True or False
// Given [2, 4, 6, 8, 10], check whether the sum is divisible by 5.

// Answer

// let numbers = [2, 4, 6, 8, 10];

// let result = numbers.reduce((acc, num) => acc + num, 0) % 5 === 0;

// console.log(result);

// Question 7: Numerical
// Given [10, 20, 30, 40, 50], calculate the sum of only the even numbers using reduce().

// Answer

// let numbers = [10, 20, 30, 40, 50];

// let result = numbers.reduce((acc, num) => {
//     return num % 2 === 0 ? acc + num : acc;
// }, 0);

// console.log(result);

// Question 8: Numerical
// Given [3, 6, 9, 12, 15], calculate the sum of their squares.

// Answer

// let numbers = [3, 6, 9, 12, 15];

// let result = numbers.reduce((acc, num) => acc + num ** 2, 0);

// console.log(result);

// Question 9: True or False
// Given [5, 10, 15, 20, 25], check whether their total sum is equal to 75.

// Answer

// let numbers = [5, 10, 15, 20, 25];

// let result = numbers.reduce((acc, num) => acc + num, 0) === 75;

// console.log(result);

// Question 10: Numerical
// Given [2, 4, 6, 8], calculate the total sum and multiply the result by 2.

// Answer

// let numbers = [2, 4, 6, 8];

// let result = numbers.reduce((acc, num) => acc + num, 0) * 2;

// console.log(result);

// 5. find() — 10 QUESTIONS AND ANSWERS
// Question 1: Numerical
// Given [5, 10, 15, 20, 25, 30], find the first number greater than 15.

// Answer

// let numbers = [5, 10, 15, 20, 25, 30];

// let result = numbers.find(num => num > 15);

// console.log(result);

// Question 2: True or False
// Given [3, 7, 11, 15, 20], check whether the first even number found is greater than 10.

// Answer

// let numbers = [3, 7, 11, 15, 20];

// let result = numbers.find(num => num % 2 === 0) > 10;

// console.log(result);

// Question 3: Numerical
// Given [12, 18, 25, 30, 35, 40], find the first number divisible by 5.

// Answer

// let numbers = [12, 18, 25, 30, 35, 40];

// let result = numbers.find(num => num % 5 === 0);

// console.log(result);

// Question 4: Numerical
// Given [4, 9, 14, 19, 24, 29], find the first odd number.

// Answer

// let numbers = [4, 9, 14, 19, 24, 29];

// let result = numbers.find(num => num % 2 !== 0);

// console.log(result);

// Question 5: True or False
// Given [5, 10, 15, 20, 25], check whether the first number greater than 15 is divisible by 5.

// Answer

// let numbers = [5, 10, 15, 20, 25];

// let result = numbers.find(num => num > 15) % 5 === 0;

// console.log(result);

// Question 6: Numerical
// Given [100, 250, 350, 450, 550], find the first number greater than 300.

// Answer

// let numbers = [100, 250, 350, 450, 550];

// let result = numbers.find(num => num > 300);

// console.log(result);

// Question 7: Numerical
// Given [7, 12, 17, 22, 27, 32], find the first number divisible by both 2 and 3.

// Answer

// let numbers = [7, 12, 17, 22, 27, 32];

// let result = numbers.find(num =>
//     num % 2 === 0 && num % 3 === 0
// );

// console.log(result);

// Question 8: True or False
// Given [11, 13, 17, 19, 21], check whether find() returns a number greater than 20 when searching for an even number.

// Answer

// let numbers = [11, 13, 17, 19, 21];

// let result = numbers.find(num => num % 2 === 0) > 20;

// console.log(result);

// Question 9: Numerical
// Given [2, 5, 8, 11, 14, 17], find the first number greater than 10.

// Answer

// let numbers = [2, 5, 8, 11, 14, 17];

// let result = numbers.find(num => num > 10);

// console.log(result);

// Question 10: Numerical
// Given [15, 25, 35, 45, 55], find the first number divisible by 10.

// Answer

// let numbers = [15, 25, 35, 45, 55];

// let result = numbers.find(num => num % 10 === 0);

// console.log(result);

// 6. findIndex() — 10 QUESTIONS AND ANSWERS
// Question 1: Numerical
// Given [10, 20, 30, 40, 50], find the index of the first number greater than 25.

// Answer

// let numbers = [10, 20, 30, 40, 50];

// let result = numbers.findIndex(num => num > 25);

// console.log(result);

// Question 2: True or False
// Given [3, 5, 8, 11, 14], check whether the index of the first even number is 2.

// Answer

// let numbers = [3, 5, 8, 11, 14];

// let result = numbers.findIndex(num => num % 2 === 0) === 2;

// console.log(result);

// Question 3: Numerical
// Given [5, 10, 15, 20, 25], find the index of 20.

// Answer

// let numbers = [5, 10, 15, 20, 25];

// let result = numbers.findIndex(num => num === 20);

// console.log(result);

// Question 4: Numerical
// Given [11, 13, 16, 19, 22, 25], find the index of the first even number.

// Answer

// let numbers = [11, 13, 16, 19, 22, 25];

// let result = numbers.findIndex(num => num % 2 === 0);

// console.log(result);

// Question 5: True or False
// Given [2, 4, 6, 8, 10], check whether the index of the first number greater than 5 is 2.

// Answer

// let numbers = [2, 4, 6, 8, 10];

// let result = numbers.findIndex(num => num > 5) === 2;

// console.log(result);

// Question 6: Numerical
// Given [100, 200, 300, 400, 500], find the index of the first number greater than 350.

// Answer

// let numbers = [100, 200, 300, 400, 500];

// let result = numbers.findIndex(num => num > 350);

// console.log(result);

// Question 7: Numerical
// Given [7, 14, 21, 28, 35], find the index of the first number divisible by 7 and greater than 20.

// Answer

// let numbers = [7, 14, 21, 28, 35];

// let result = numbers.findIndex(num =>
//     num % 7 === 0 && num > 20
// );

// console.log(result);

// Question 8: True or False
// Given [1, 3, 5, 7, 9], check whether findIndex() returns -1 when searching for an even number.

// Answer

// let numbers = [1, 3, 5, 7, 9];

// let result = numbers.findIndex(num => num % 2 === 0) === -1;

// console.log(result);

// Question 9: Numerical
// Given [12, 18, 24, 30, 36], find the index of the first number divisible by 5.

// Answer

// let numbers = [12, 18, 24, 30, 36];

// let result = numbers.findIndex(num => num % 5 === 0);

// console.log(result);

// Question 10: Numerical
// Given [4, 8, 12, 16, 20], find the index of the first number greater than 15.

// Answer:

// let numbers = [4, 8, 12, 16, 20];

// let result = numbers.findIndex(num => num > 15);

// console.log(result);