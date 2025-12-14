let arr1 = [1,2,3,4,5,6]
let arr2 = [20,16,15,14]
let arr3 = []

function reverseArr(arr){
    let reverse = []
    for(let i = arr.length - 1; i >= 0; i--){
        reverse.push(arr[i]);
    }
    return reverse;
}

console.log(reverseArr(arr1));
console.log(reverseArr(arr2));
console.log(reverseArr(arr3));

