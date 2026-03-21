let user={
    name:'crystal',
    age:30,
    email:'lavyaagrawal123@gmail.com',
    blogs:['why mac & chhese rules','10 things to make with marmite'],
    //lets add method
    login: function(){
        console.log("the user logged in")
    },
    logout(){
        console.log("user logged out");
    },
    logBlogs(){
        //this keyword is used to access
        //console.log(this.blogs)
        console.log('this user has wriiten the folowing blogs:');
        this.blogs.forEach(blog=>{
            console.log(blog);
        })
    }
    
};
user.login();
user.logout();
user.logBlogs();

