let arr = [12, 5, 8, 20, 15, 30];

console.log(arr[0]);
console.log(arr[arr.length - 1]);

console.log(arr.length);

let sum = 0;
for (let i = 0; i < arr.length; i++) {
  sum += arr[i];
}
console.log(sum);
