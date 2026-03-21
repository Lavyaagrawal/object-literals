//array of objects
// const blogs = [
//   { title: "why mac & chhese rules", likes: 30 },
//   { title: "10 things to make with marmite", likes: 50 },
// ];
let user = {
  name: "crystal",
  age: 30,
  email: "lavyaagrawal123@gmail.com",
  blogs: [
    { title: "why mac & chhese rules", likes: 30 },
    { title: "10 things to make with marmite", likes: 50 }
  ],
  //lets add method
  login: function () {
    console.log("the user logged in");
  },
  logout() {
    console.log("user logged out");
  },
  logBlogs() {
    //this keyword is used to access
    //console.log(this.blogs)
    console.log("this user has wriiten the folowing blogs:");
    this.blogs.forEach((blog) => {
      console.log(blog.title,blog.likes);
    });
  },
};
user.login();
user.logout();
user.logBlogs();

