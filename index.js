const users = [
  { firstName: "akshay", lastName: "saini", age: 26 },
  { firstName: "donald", lastName: "trump", age: 75 },
  { firstName: "akshita", lastName: "sai", age: 66 },
  { firstName: "akash", lastName: "nalni", age: 26 },
];

//find list of full name 
//['akshay saini','donald trump',........]
//map
const output =users.map(x=>x.firstName +" "+x.lastName);
console.log(output)

//acc={ 26: 2,75: 1, 50:1} n.o of people with same age

//use reduce 
const output1=users.reduce(function(acc,curr){
if(acc[curr.age]){
acc[curr.age]=++acc[curr.age];
}
else{
    acc[curr.age]=1
}
return acc;
},{})
console.log(output1)

//filter
//first name of all the people whose age is below 30
const output2=users.filter((x)=>x.age<30).map((x)=>x.firstName)
console.log(output2);