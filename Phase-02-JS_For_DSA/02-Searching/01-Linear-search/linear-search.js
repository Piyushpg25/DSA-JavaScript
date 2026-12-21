let arr = [10, 20, 30, 40, 50];
let target = 40;
let found = false;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
        console.log(`Element found at index ${i}`);
        found = true;
        break;
    }
}

if (!found) {
    console.log("Element Not Found");
}