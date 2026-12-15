let arr = [55,23,12,12,12,12,12,19,55,17 ,17 ,17,17,32]

let max = Math.max(arr[0], arr[1]);
let min = Math.min(arr[0], arr[1]);

for (let i = 2; i <= arr.length - 1; i++) {
  if (arr[i] < max) {
    min = max;
    max = arr[i];
  } else if(arr[i] < min && max !== arr[i]) {
    min = arr[i];
  }
}

console.log("Minimum :", max);
console.log("Second Minimum :", min);
