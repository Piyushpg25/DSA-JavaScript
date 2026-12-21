let arr = [5, 12, 8, 20, 15, 30, 8];
let target = 8;
let count = 0;


for (let i = 0; i < arr.length; i++) {
  if (arr[i] === target) {
    count++;
  }
}

if (count > 0) {
  console.log(`${target} occurs ${count} times`);
} else {
    console.log("Element not found")
}
