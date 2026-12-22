let arr = [10, 20, 30, 40, 50, 60, 70];
let target = 60;

let left = 0;
let right = arr.length - 1;
let found = false;

while (left <= right) {

    // Calculate middle index
    let mid = Math.floor((left + right) / 2);

    // Compare middle element with target
    if (arr[mid] === target) {
        console.log("Target found at index:", mid);
        found = true;
        break;
    }

    // Update left or right
    else if (arr[mid] < target) {
        left = mid + 1;
    }

    else {
        right = mid - 1;
    }
}

if (!found) {
    console.log("Target Not Found");
}