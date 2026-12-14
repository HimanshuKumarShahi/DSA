let prompt = require("prompt-sync")();
let values = [];

// To add values in Array from last.
values.push(1);
values.push(22);
values.push(300);
values.push({ id: 12, name: "VS Code" });
values.push("work");

console.log(values);

values.pop();
// values[6]='Book'
console.log(values);

let arr = new Array(2);
arr[0] = 55;
arr[1] = 15;
arr[2] = 99;
arr[3] = 1;
console.log(arr);

let num_Array = new Array(5);
let sum = 0;
for (let i = 0; i <= num_Array.length - 1; i++) {
  num_Array[i] = Number(prompt("Enter a Value:"));
  sum += num_Array[i];
}
// num_Array[1] = Number(prompt("Enter a Number:"));
// num_Array[2] = Number(prompt("Enter a Number:"));
// num_Array[3] = Number(prompt("Enter a Number:"));
// num_Array[4] = Number(prompt("Enter a Number:"));
console.log(num_Array);
console.log(sum);
