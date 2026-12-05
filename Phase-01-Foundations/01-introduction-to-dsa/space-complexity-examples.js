// ======================================
// 1. O(1) Auxiliary Space - Find Maximum
// ======================================

function findMax(arr) {
    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}

console.log("Maximum:", findMax([5, 10, 3, 20, 8]));

// Time Complexity: O(n)
// Auxiliary Space: O(1)


// ======================================
// 2. O(n) Auxiliary Space - Copy Array
// ======================================

function copyArray(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        result.push(arr[i]);
    }

    return result;
}

console.log("Copied Array:", copyArray([1, 2, 3, 4, 5]));

// Time Complexity: O(n)
// Auxiliary Space: O(n)


// ======================================
// 3. O(1) Auxiliary Space - Loop
// ======================================

function countLoop(n) {
    for (let i = n; i > 0; i--) {
        console.log(i);
    }
}

countLoop(5);

// Time Complexity: O(n)
// Auxiliary Space: O(1)


// ======================================
// 4. O(n) Auxiliary Space - Recursion
// ======================================

function countRecursion(n) {
    if (n === 0) return;

    console.log(n);
    countRecursion(n - 1);
}

countRecursion(5);

// Time Complexity: O(n)
// Auxiliary Space: O(n)


// ======================================
// 5. O(1) Auxiliary Space - In-place Reverse
// ======================================

function reverseArrayInPlace(arr) {
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        let temp = arr[left];

        arr[left] = arr[right];
        arr[right] = temp;

        left++;
        right--;
    }

    return arr;
}

console.log(
    "In-place Reverse:",
    reverseArrayInPlace([1, 2, 3, 4, 5])
);

// Time Complexity: O(n)
// Auxiliary Space: O(1)


// ======================================
// 6. O(n) Auxiliary Space - New Array Reverse
// ======================================

function reverseArrayNew(arr) {
    let result = [];

    for (let i = arr.length - 1; i >= 0; i--) {
        result.push(arr[i]);
    }

    return result;
}

console.log(
    "New Array Reverse:",
    reverseArrayNew([1, 2, 3, 4, 5])
);

// Time Complexity: O(n)
// Auxiliary Space: O(n)