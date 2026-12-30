
# Insertion Sort

## 1. What is Insertion Sort?

Insertion Sort is a sorting algorithm that builds a sorted array one element at a time.

It takes each element and inserts it into its correct position in the sorted portion of the array.

**Real-life example:** Arranging playing cards in your hand.

## 2. How does it work?

1. Start from the second element.
2. Store the current element in a variable.
3. Compare it with the elements on its left.
4. If the left element is greater, shift it one position to the right.
5. Repeat until the correct position is found.
6. Insert the current element.

## 3. JavaScript Code

```javascript
let arr = [5, 3, 8, 2, 4];

for (let i = 1; i < arr.length; i++) {
    let current = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > current) {
        arr[j + 1] = arr[j];
        j--;
    }

    arr[j + 1] = current;
}

console.log(arr);
```

Output:

```javascript
[2, 3, 4, 5, 8]
```

## 4. Important Variables

- `i`: Selects the current element.
- `current`: Stores the element that needs to be inserted.
- `j`: Checks elements on the left side.
- `arr[j + 1] = arr[j]`: Shifts an element one position right.
- `arr[j + 1] = current`: Inserts the current element in its correct position.

## 5. Time Complexity

| Case         | Complexity |
| ------------ | ---------- |
| Best Case    | O(n)       |
| Average Case | O(n²)     |
| Worst Case   | O(n²)     |

## 6. Space Complexity

O(1) – Uses constant extra space.

## 7. Properties

- In-place sorting algorithm.
- Stable sorting algorithm.
- Efficient for small or nearly sorted arrays.
- Builds the sorted portion one element at a time.
