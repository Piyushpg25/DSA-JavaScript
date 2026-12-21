
# Linear Search

## 1. What is Linear Search?

Linear Search is a searching algorithm that checks each element of an array one by one until the target element is found or the array ends.

It is also called Sequential Search.

## 2. How Does It Work?

1. Start from the first element.
2. Compare the current element with the target.
3. If both are equal, the element is found.
4. Otherwise, move to the next element.
5. If the loop ends without finding the target, the element is not present.

## 3. Example

```javascript
let arr = [10, 20, 30, 40, 50];
let target = 30;
```

Output:

```text
Element Found
```

## 4. Finding an Element's Index

```javascript
let arr = [10, 20, 30, 40, 50];
let target = 40;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
        console.log(`Element found at index ${i}`);
        break;
    }
}
```

Output:

```text
Element found at index 3
```

## 5. Counting Occurrences

Linear Search can also count how many times a target appears.

```javascript
let arr = [5, 12, 8, 20, 15, 30, 8];
let target = 8;
let count = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
        count++;
    }
}

console.log(`${target} occurs ${count} times`);
```

Output:

```text
8 occurs 2 times
```

## 6. Time Complexity

| Case         | Complexity |
| ------------ | ---------- |
| Best Case    | O(1)       |
| Average Case | O(n)       |
| Worst Case   | O(n)       |

- Best Case: Target is at the first index.
- Average Case: Target is somewhere in the middle.
- Worst Case: Target is at the last index or not present.

## 7. Space Complexity

O(1) – Linear Search uses constant extra space.

## 8. Advantages

- Easy to understand and implement.
- Works on sorted and unsorted arrays.
- No extra data structure is required.

## 9. Disadvantages

- Slow for large arrays.
- May need to check every element.

## 10. Important Points

- Linear Search checks elements one by one.
- It works on sorted and unsorted arrays.
- `break` stops the loop when the target is found.
- Array indexing starts from 0.
- Time Complexity: O(n) in the worst case.
- Space Complexity: O(1).
