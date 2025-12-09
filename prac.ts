const age : number | string = '25';
const name1 : string = "Alice";
let isAdmin : boolean = true;
let gender = 'female';

let arr : number[] = [1,2,3,5]
let obj : {name : string, age : number};

obj = {
    name : "Bob",
    age : 30
}
console.log(`Name: ${name1}, Age: ${age} , Admin: ${isAdmin} , Gender: ${gender}`);
console.log(obj);