
# Bubble Sort

## 1. What is Bubble Sort?

Bubble Sort is a simple sorting algorithm that repeatedly compares adjacent elements and swaps them if they are in the wrong order.

It sorts the array by moving the largest element to the right side after every pass.

## 2. How Bubble Sort Works

1. Start from the first element.
2. Compare two adjacent elements.
3. If the left element is greater than the right element, swap them.
4. Move to the next pair.
5. Repeat until the pass is complete.
6. After each pass, the largest unsorted element reaches its correct position.
7. Continue until the array is sorted.

## 3. Example

Input:

```javascript
let arr = [10, 5, 8, 2];
```

First Pass:

```text
[10, 5, 8, 2]
[5, 10, 8, 2]
[5, 8, 10, 2]
[5, 8, 2, 10]
```

Second Pass:

```text
[5, 8, 2, 10]
[5, 2, 8, 10]
```

Third Pass:

```text
[5, 2, 8, 10]
[2, 5, 8, 10]
```

Sorted Array:

```javascript
[2, 5, 8, 10]
```

## 4. Bubble Sort Code

```javascript
let arr = [10, 5, 8, 2];

for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
        }
    }
}

console.log(arr);
```

## 5. Optimized Bubble Sort

We can optimize Bubble Sort using a `swapped` variable.

If no swapping happens during a complete pass, the array is already sorted and the algorithm can stop early.

```javascript
let arr = [1, 2, 3, 4, 5];

for (let i = 0; i < arr.length; i++) {
    let swapped = false;

    for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;

            swapped = true;
        }
    }

    if (!swapped) {
        break;
    }
}

console.log(arr);
```

## 6. Time Complexity

| Case                  | Complexity |
| --------------------- | ---------- |
| Best Case (Optimized) | O(n)       |
| Average Case          | O(n²)     |
| Worst Case            | O(n²)     |

## 7. Space Complexity

Auxiliary Space: O(1)

Bubble Sort sorts the array in-place and uses only a constant amount of extra memory.

## 8. Advantages

- Easy to understand and implement.
- Does not require extra array space.
- Stable sorting algorithm.
- Optimized version performs well on already sorted arrays.

## 9. Disadvantages

- Slow for large datasets.
- Average and worst-case time complexity is O(n²).
- Less efficient than Merge Sort and Quick Sort for large arrays.

## 10. Important Points

1. Bubble Sort compares adjacent elements.
2. Swap happens when the left element is greater than the right element.
3. Every pass moves the largest unsorted element to its correct position.
4. Outer loop controls passes.
5. Inner loop performs comparisons.
6. `arr.length - i - 1` avoids comparing already sorted elements and prevents accessing outside the array.
7. `swapped` flag helps optimize the algorithm.
8. Bubble Sort is a stable sorting algorithm.
9. Bubble Sort is an in-place sorting algorithm.
