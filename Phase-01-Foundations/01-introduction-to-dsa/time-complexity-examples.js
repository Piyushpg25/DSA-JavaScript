// ===================================
// 1. O(1) - Constant Time
// ===================================

let arr1 = [10, 20, 30, 40, 50];

console.log(arr1[0]);

// Time Complexity: O(1)


// ===================================
// 2. O(n) - Linear Time
// ===================================

let arr2 = [10, 20, 30, 40, 50];

for (let i = 0; i < arr2.length; i++) {
    console.log(arr2[i]);
}

// Time Complexity: O(n)


// ===================================
// 3. O(n²) - Quadratic Time
// ===================================

let arr3 = [1, 2, 3, 4, 5];

for (let i = 0; i < arr3.length; i++) {
    for (let j = 0; j < arr3.length; j++) {
        console.log("Hello");
    }
}

// Total operations = 5 × 5 = 25
// Time Complexity: O(n²)

// ===================================
// 4. O(log n) - Binary Search
// ===================================

function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid;
        }

        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}

console.log(binarySearch([10, 20, 30, 40, 50], 40));

// Time Complexity: O(log n)


// ===================================
// 5. O(2^n) - Exponential
// ===================================

function exponential(n) {
    for (let i = 0; i < 2 ** n; i++) {
        console.log(i);
    }
}

// Time Complexity: O(2^n)


// ===================================
// 6. Linear Search
// ===================================

function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }

    return -1;
}

console.log(linearSearch([5, 10, 15, 20, 25], 25));

// Best Case: O(1)
// Average Case: O(n)
// Worst Case: O(n)