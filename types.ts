// type adr = String;

// let address : adr = 'Str.'

// console.log(`Adress is ${address}`)
interface obj{
    name: String,
    age: Number,
    Adress: String[]
}

let detail : obj2 = {
    name: 'Moiz',
    age: 22,
    Adress: ['1', '2'],
    Gender: 'Male'
}

interface detail2 extends Omit<obj,'Adress'>{}

interface obj2 extends obj {
    Gender: String
}

type Gender = 'Male' | 'Female';
let gender: Gender;
gender = 'Male'; // Valid

console.log(detail)


type adddr = [Number, String]
let addreee : adddr = [1,'wewe']