export default class user{
    constructor(name){
        this.name=name;
    }
    text(){
        console.log(`Hello, ${this.name}`);
    }
}
export function printID(id){
    console.log(`ID : ${id}`);
}