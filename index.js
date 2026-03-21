//filter function
//it keeps the value only when the function return true
const arr = [5, 1, 3, 2, 6];
//filter odd values
function isOdd(x) {
  return x % 2;
}
const output = arr.filter(isOdd);
console.log(output);
//filter even values
const outputeven = arr.filter((x)=> {
    return x%2==0;
});
console.log(outputeven);
//values gretaer than 4

const outputgreater = arr.filter(function isgreaterthanfour(x) {
  return x > 4;
});
console.log(outputgreater);