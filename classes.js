class Person{
    constructor() {
        this.species = "Homp sapiens";
        this.branch =branch ;
    }
    eat(){
        console.log("EAt");
    }
    walk(){
        console.log("Walk");
    
    }
    sleep(){
        console.log("Sleep atleast 6hrs");
    }
}

class Engineer extends Person {
    constructor(branch){
        super(branch);
    }
    work(){
        console.log("Solve problem and learn");
    }
}
let engObj = new Engineer("Robotics");