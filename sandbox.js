let user={
    name:'crystal',
    age:30,
    email:'lavyaagrawal123@gmail.com',
    blogs:['why mac & chhese rules','10 things to make with marmite'],
    //lets add method
    login: function(){
        console.log("the user logged in")
    },
    logout: function(){
        console.log("user logged out");
    },
    
};
user.login();
user.logout();

