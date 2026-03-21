let user={
    name:'crystal',
    age:30,
    email:'lavyaagrawal123@gmail.com',
    blogs:['why mac & chhese rules','10 things to make with marmite']
};

console.log(user)
//to access any property from object using dot notation
console.log(user.name);
console.log(user.blogs);
//to overwrite values
user.age=35;
console.log(user.age);

// to access any property of objects using square notation
console.log(user['name']);
user['name']='lavya';
console.log(user["name"]);

console.log(typeof user);
