let arr1 = [85,70,78,92];
let arr2 = [10,20,30];
let arr3 = [];

function averageArr(arr){
    if (arr.length == 0){
        return 0;
    }
    
    let sum = 0;

    for(let i = 0; i <= arr.length - 1; i++){
        sum += arr[i];
    }

    let average = sum / arr.length;
    return average;
}

console.log(averageArr(arr1));
console.log(averageArr(arr2));
console.log(averageArr(arr3));