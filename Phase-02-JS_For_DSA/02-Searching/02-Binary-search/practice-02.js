let arr = [4, 8, 12, 16, 20, 24, 28, 32, 36, 40];
let target = 28;

let left = 0;
let right = arr.length - 1;
let found = false;

while (left <= right) {
  let mid = left + Math.floor((right - left) / 2);

  if (arr[mid] === target) {
    console.log(`Element found at index: ${mid}`);
    found = true;
    break;
  } else if (arr[mid] < target) {
    left = mid + 1;
  } else {
    right = mid - 1;
  }
}
if (!found) {
  console.log("Element not found");
}
