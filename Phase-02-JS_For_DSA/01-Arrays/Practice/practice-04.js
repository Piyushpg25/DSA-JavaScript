let arr = [10, 20, 10, 30, 20, 10, 40];

// count the frequency of each element in the array
let frequency = {};
for (let i = 0; i < arr.length; i++) {
    let element = arr[i];
    if (frequency[element]) {
        frequency[element]++;
    }
    else {
        frequency[element] = 1;
    }
}

// print the frequency of each element
for (let key in frequency) {
    console.log(key + " occurs " + frequency[key] + " times");
}