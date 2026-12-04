
# Time Complexity

## 1. What is Time Complexity?

Time Complexity tells us how the number of operations in an algorithm grows when the input size increases.

It does not measure the exact time in seconds.

We use Big-O notation to describe the growth of an algorithm.

## 2. Input Size (n)

- n represents the size of the input.
- If an array has 5 elements, n = 5.
- If an array has 1000 elements, n = 1000.

## 3. O(1) – Constant Time

The number of operations remains constant regardless of input size.

Example:

```javascript
let arr = [10, 20, 30, 40, 50];

console.log(arr[0]);
```

Accessing the first element takes constant time.

Time Complexity: O(1)

## 4. O(n) – Linear Time

When the number of operations grows proportionally with input size.

Example:

```javascript
let arr = [10, 20, 30, 40, 50];

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}
```

If there are 5 elements, the loop runs 5 times.

If there are 1000 elements, the loop runs 1000 times.

Time Complexity: O(n)

## 5. O(n²) – Quadratic Time

When a nested loop runs n times inside another loop that also runs n times.

Example:

```javascript
let arr = [1, 2, 3, 4, 5];

for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
        console.log("Hello");
    }
}
```

For 5 elements:

Outer loop = 5 times

Inner loop = 5 times for each outer iteration.

Total operations = 5 × 5 = 25

Time Complexity: O(n²)

## Important Points

- O(1) = Constant
- O(n) = Linear
- O(n²) = Quadratic
- A single loop commonly gives O(n).
- Two nested loops commonly give O(n²).

## What I Learned

I learned how to identify O(1), O(n), and O(n²) by analyzing JavaScript code and counting loop iterations.


## 6. O(2ⁿ) – Exponential Time

The number of operations doubles when the input size increases by one.

Example:

```javascript
function exponential(n) {
    for (let i = 0; i < 2 ** n; i++) {
        console.log(i);
    }
}
```

Time Complexity: O(2ⁿ)

## 7. Best, Average and Worst Case

These cases describe how an algorithm performs for different inputs.

### Best Case

The minimum number of operations required.

Example: Searching for an element at the first position.

Linear Search: O(1)

### Average Case

The expected number of operations for a typical input.

Linear Search: O(n)

### Worst Case

The maximum number of operations required.

Example: Element is at the last position or does not exist.

Linear Search: O(n)

## 8. Complexity Comparison

From faster to slower:

1. O(1) – Constant
2. O(log n) – Logarithmic
3. O(n) – Linear
4. O(n log n) – Linearithmic
5. O(n²) – Quadratic
6. O(2ⁿ) – Exponential

## 9. Binary Search

Binary Search repeatedly divides a sorted array into half.

Important condition: The array must be sorted.

Time Complexity: O(log n)

## 10. Merge Sort

Merge Sort uses the Divide and Conquer approach.

It divides an array into smaller parts and merges them in sorted order.

Time Complexity: O(n log n)
