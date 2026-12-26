let arr = [4,2,7,1,5]
let swappedCount = 0;

for(let i =0; i < arr.length; i++){
    let swapped = false;
    for(let j =0; j < arr.length - i -1; j++){
        if(arr[j] < arr[j+1]){
            let temp = arr[j+1]
            arr[j+1] = arr[j]
            arr[j] = temp
            swapped = true
            swappedCount++
        }
    }
    if(!swapped){
        break;
    }
}
console.log(arr)
console.log("Total Swaps:", swappedCount)