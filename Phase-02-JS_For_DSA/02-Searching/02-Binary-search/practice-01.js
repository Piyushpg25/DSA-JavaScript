let arr = [3, 6, 9, 12, 15, 18, 21, 24, 27];
let target = 18;

let left = 0;
let right = arr.length -1;
let found = false;

while(left <= right){

    let mid = Math.floor((left + right) / 2);

    if(arr[mid] === target){
        console.log("Target found at index:", mid);
        found = true;
        break;
    }

    else if(arr[mid] < target){
        left = mid + 1;
    }

    else{
        right = mid - 1;
    }

}
if(!found){
    console.log("Target Not Found");
}