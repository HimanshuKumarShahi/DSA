let arr = [10, 22, 13, 7, 189, 36];
let max = arr[0];
let min = arr[0];
for (let i = 1; i < arr.length; i++) {
  if (max < arr[i]) {
    max = arr[i];
  }
  if (min > arr[i]) {
    min = arr[i];
  }
}

console.log("Maximum Number :", max);
console.log("Minimum Number :", min);
