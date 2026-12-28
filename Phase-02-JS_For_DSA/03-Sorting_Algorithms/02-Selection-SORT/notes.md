
# Selection Sort

## 1. What is Selection Sort?

Selection Sort is a sorting algorithm that repeatedly finds the smallest element from the unsorted portion of an array and places it at the beginning.

## 2. How does it work?

1. Assume the first element is the smallest.
2. Compare it with the remaining elements.
3. Find the smallest element.
4. Swap it with the first element of the unsorted portion.
5. Repeat until the array is sorted.

## 3. JavaScript Implementation

```javascript
let arr = [29, 10, 14, 37, 13];

for (let i = 0; i < arr.length; i++) {
    let minIndex = i;

    for (let j = i + 1; j < arr.length; j++) {
        if (arr[j] < arr[minIndex]) {
            minIndex = j;
        }
    }

    if (minIndex !== i) {
        let temp = arr[i];
        arr[i] = arr[minIndex];
        arr[minIndex] = temp;
    }
}

console.log(arr);
```

Output:

```javascript
[10, 13, 14, 29, 37]
```

## 4. Important Variables

- `i`: Current position where the smallest element should be placed.
- `j`: Used to check the remaining elements.
- `minIndex`: Stores the index of the smallest element found so far.
- `temp`: Temporarily stores a value during swapping.

## 5. Time Complexity

| Case         | Complexity |
| ------------ | ---------- |
| Best Case    | O(n²)     |
| Average Case | O(n²)     |
| Worst Case   | O(n²)     |

Selection Sort always checks the remaining unsorted elements, even if the array is already sorted.

## 6. Space Complexity

**O(1)** – Selection Sort sorts the array in place and uses constant extra space.

## 7. Characteristics

- In-place sorting algorithm.
- Generally unstable sorting algorithm.
- Performs at most one swap per pass.
- Simple to understand and implement.
- Not efficient for large datasets.
