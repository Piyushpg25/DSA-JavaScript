let arr = [10, 10, 10, 20, 20];

let duplicate = [];

for(let i = 0; i < arr.length; i++){
    for(let j = i + 1; j < arr.length; j++){
        if(arr[i] === arr[j]){
            if(!duplicate.includes(arr[i])){
                duplicate.push(arr[i]);
            }
        }
    }
}

console.log(duplicate);