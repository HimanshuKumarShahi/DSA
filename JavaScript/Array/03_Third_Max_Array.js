let arr = [89, 31, 56, 78, 12, 0o1, 99];

let max = Math.max(arr[0], arr[1]);
let min = Math.min(arr[0], arr[1]);

for (let i = 2; i <= arr.length - 1; i++) {
  if (arr[i] > max) {
    min = max;
    max = arr[i];
  } else if (arr[i] > min) {
    min = arr[i];
  }
}

console.log("Maximum :", max);
console.log("Second Maximum :", min);
