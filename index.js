//reduce
const arr = [5, 1, 3, 2, 6];


//sum function in traditonal way
function findSum(arr){
    let sum=0;
    for(let i=0;i<arr.length;i++){
        sum=sum + arr[i]

    }
    return sum;
}
console.log(findSum(arr));
//reduce fuction for sum
//acc keeping the sum and curr is iterating through array in reduce function
const output= arr.reduce(function(acc,curr){
acc=acc+curr;
return acc
},0)
console.log(output)

//max in traditional way
function FindMax(arr){
    let max=0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]>max){
            max=arr[i];
        }
    }
    return max;
}
console.log(FindMax(arr));
//reduce funtion to find max
//the zero is the initial value of max
const output1 =arr.reduce(function(max,curr){
if(curr>max){
    max=curr;
}
return max;
},0);
console.log(output1);
