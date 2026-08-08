let DATA = "Secret information";
console.log("HELLO! SCRiPT Is WORKING");
class student {
    constructor(name, email,branch,id){
        this.name = name;
        this.email = email;
        this.branch = branch;
        this.id = id;
    }
    viewData(){
        console.log("data=", DATA);
    }
}
class Admin extends student {
    constructor(name, email,branch,id){
        super(name, email,branch,id);
    }
    editData(){ 
        DATA = "New data";
}
}
let  student1 = new student("John", "abc@gmail.com","CSE","3456");
let  s2 = new student("Merc","ghc@gmail.com","IT","3455");