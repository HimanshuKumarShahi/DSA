let arr = [98, 67, 34, 66, 12, 34, 63, 12, 90, 11];

let i = 0,
  j = arr.length - 1;

while (i < j) {
  [arr[i], arr[j]] = [arr[j], arr[i]];
  i++;
  j--;
}
console.log(arr);
