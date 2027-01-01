
# Merge Sort

## 1. What is Merge Sort?

Merge Sort is a sorting algorithm that uses the Divide and Conquer technique to sort an array.

It divides an array into smaller parts, sorts those parts, and then merges them into one sorted array.

## 2. Divide and Conquer

Divide and Conquer has three steps:

1. Divide – Break a big problem into smaller problems.
2. Conquer – Solve the smaller problems.
3. Combine – Combine their results to get the final answer.

## 3. How Merge Sort Works

Example:

```javascript
let arr = [8, 4, 6, 2];
```

### Step 1: Divide

```text
       [8, 4, 6, 2]
         /      \
      [8, 4]   [6, 2]
```

### Step 2: Divide Again

```text
       [8, 4]      [6, 2]
        /  \        /  \
      [8]  [4]    [6]  [2]
```

When an array contains only one element, it is already sorted.

### Step 3: Merge

Merge smaller arrays in sorted order.

```text
[8] + [4] = [4, 8]

[6] + [2] = [2, 6]
```

### Step 4: Final Merge

```text
[4, 8] + [2, 6]

Final Sorted Array:

[2, 4, 6, 8]
```

## 4. Base Case

The base case stops recursion.

```javascript
if (arr.length <= 1) {
    return arr;
}
```

Explanation:

- If the array has 0 or 1 elements, it is already sorted.
- Return the array without dividing it further.

## 5. Divide the Array

```javascript
let mid = Math.floor(arr.length / 2);

let left = mergeSort(arr.slice(0, mid));
let right = mergeSort(arr.slice(mid));
```

Explanation:

- `mid` finds the middle index.
- `slice(0, mid)` extracts the left portion.
- `slice(mid)` extracts the right portion.
- `mergeSort()` recursively sorts both portions.

## 6. Merge Function

The merge function combines two sorted arrays into one sorted array.

Important variables:

- `result` – Stores the merged elements.
- `i` – Tracks the index of the left array.
- `j` – Tracks the index of the right array.

### Compare Elements

```javascript
while (i < left.length && j < right.length) {

    if (left[i] < right[j]) {
        result.push(left[i]);
        i++;
    } else {
        result.push(right[j]);
        j++;
    }
}
```

Explanation:

- Compare the current elements of both arrays.
- Add the smaller element to result.
- Increase the index of the array from which the element was taken.

### Add Remaining Elements

```javascript
while (i < left.length) {
    result.push(left[i]);
    i++;
}

while (j < right.length) {
    result.push(right[j]);
    j++;
}
```

Explanation:

If one array finishes before the other, add all remaining elements to the result.

## 7. Complete JavaScript Code

```javascript
function mergeSort(arr) {

    // Base case
    if (arr.length <= 1) {
        return arr;
    }

    // Divide
    let mid = Math.floor(arr.length / 2);

    let left = mergeSort(arr.slice(0, mid));
    let right = mergeSort(arr.slice(mid));

    // Merge
    return merge(left, right);
}

function merge(left, right) {

    let result = [];

    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {

        if (left[i] < right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }

    while (i < left.length) {
        result.push(left[i]);
        i++;
    }

    while (j < right.length) {
        result.push(right[j]);
        j++;
    }

    return result;
}

let arr = [12, 5, 8, 3, 10, 2];

console.log(mergeSort(arr));
```

Output:

```javascript
[2, 3, 5, 8, 10, 12]
```

## 8. Time Complexity

| Case         | Complexity |
| ------------ | ---------- |
| Best Case    | O(n log n) |
| Average Case | O(n log n) |
| Worst Case   | O(n log n) |

Why O(n log n)?

- `log n` – The array is repeatedly divided into halves.
- `n` – Each level requires merging all elements.

Therefore, total time complexity is O(n log n).

## 9. Space Complexity

**O(n)** auxiliary space.

Reason:

The merge process creates temporary arrays to store sorted elements.

## 10. Properties of Merge Sort

- Uses Divide and Conquer.
- Uses Recursion.
- Stable sorting algorithm.
- Not an in-place sorting algorithm in this implementation.
- Requires O(n log n) time in all three cases.
- Requires O(n) auxiliary space.

## 11. Advantages

1. Efficient for large datasets.
2. Consistent O(n log n) time complexity.
3. Stable sorting algorithm.
4. Good for linked-list sorting and external sorting.

## 12. Disadvantages

1. Requires additional memory.
2. Recursive calls use call stack space.
3. Can have more overhead for small arrays compared with simpler sorting algorithms.

## 13. Important Interview Questions

1. What is Divide and Conquer?
2. Why does Merge Sort use recursion?
3. What is the base case in Merge Sort?
4. Why do we use two pointers (`i` and `j`)?
5. Why do we need two extra while loops?
6. What is the time complexity of Merge Sort?
7. What is the space complexity of Merge Sort?
8. Is Merge Sort stable?
9. Is Merge Sort an in-place sorting algorithm?
10. Difference between Merge Sort and Quick Sort.
