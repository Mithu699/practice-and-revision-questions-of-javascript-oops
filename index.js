
// you are creating a website for your college. create a class user with 2 properties , name and email .
// it also has a method called viewdata() that allow user to view website data 




let data = "secret information";
class user {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    viewdata() {
        console.log("data = ", data)
    }

}
let student1 = new user("sudhanshu", "sudhanshuzoom1@gmail.com");
let student2 = new user("mithu", "ranjansudhanshu0011@gmail.com");

let teacher1 = new user("dean", "dean@gmail.com");