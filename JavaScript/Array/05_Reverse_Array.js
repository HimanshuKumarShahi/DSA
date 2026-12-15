let arr = [45, 67, 89, 23, 55, 19, 36, 11];

let last_arr = new Array(arr.length);
let count = 0;
for (let i = arr.length - 1; i >= 0; i--) {
  last_arr[count] = arr[i];
  count++;
}
console.log(last_arr);
