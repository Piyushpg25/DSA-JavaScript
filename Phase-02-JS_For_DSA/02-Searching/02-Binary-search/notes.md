# Binary Search

## 1. What is Binary Search?

Binary Search is a searching algorithm used to find an element in a sorted array.

It repeatedly divides the search space into two halves until the target element is found or the search space becomes empty.

## 2. Important Condition

- Array must be sorted.
- Binary Search works on ascending and descending sorted arrays with appropriate comparison logic.
- It is faster than Linear Search for large sorted arrays.

## 3. How Binary Search Works

1. Set `left = 0`.
2. Set `right = arr.length - 1`.
3. Calculate the middle index.
4. Compare the middle element with the target.
5. If both are equal, target is found.
6. If middle element is smaller, search the right half.
7. If middle element is greater, search the left half.
8. Repeat until the target is found or the search space becomes empty.

## 4. Left, Right and Mid

- `left`: Starting index of the search range.
- `right`: Ending index of the search range.
- `mid`: Middle index of the search range.

Formula:

`mid = left + Math.floor((right - left) / 2)`

This formula safely calculates the middle index.

## 5. Binary Search Algorithm

```javascript
let arr = [10, 20, 30, 40, 50, 60, 70];
let target = 60;

let left = 0;
let right = arr.length - 1;
let found = false;

while (left <= right) {
    let mid = left + Math.floor((right - left) / 2);

    if (arr[mid] === target) {
        console.log("Element found at index:", mid);
        found = true;
        break;
    } else if (arr[mid] < target) {
        left = mid + 1;
    } else {
        right = mid - 1;
    }
}

if (!found) {
    console.log("Element Not Found");
}
```

## 6. Time Complexity

| Case         | Complexity |
| ------------ | ---------- |
| Best Case    | O(1)       |
| Average Case | O(log n)   |
| Worst Case   | O(log n)   |

Best case: Target is found at the middle in the first iteration.

Worst case: Search space keeps getting divided until the target is found or the element is not present.

## 7. Space Complexity

Iterative Binary Search:

- Auxiliary Space: O(1)

Only a few variables are used, regardless of array size.

## 8. Advantages

- Faster than Linear Search for large sorted arrays.
- Reduces the search space by half in every iteration.
- Time complexity is O(log n).

## 9. Disadvantages

- Array must be sorted.
- Sorting an unsorted array can require additional time.
- Not suitable for data structures where accessing the middle element is expensive, such as Linked Lists.

## 10. Important Points

1. Binary Search requires a sorted array.
2. Always initialize left and right correctly.
3. Use `while (left <= right)` to check the last remaining element.
4. Use `Math.floor()` to get an integer middle index.
5. If `arr[mid] < target`, update `left = mid + 1`.
6. If `arr[mid] > target`, update `right = mid - 1`.
7. Use `break` after finding the target.
8. Binary Search has O(log n) average and worst-case time complexity.
9. Iterative Binary Search uses O(1) auxiliary space.
