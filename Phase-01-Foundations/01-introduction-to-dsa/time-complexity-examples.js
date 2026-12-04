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