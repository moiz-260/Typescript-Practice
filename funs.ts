function add (a: number, b: number): number {
return a + b;
}

let subtract = (a: number, b: number) : number =>{
return a - b;
}

let multiply = function(a: number, b: number, c:number = 1) : number {
return a * b * c;
}

export {add, subtract, multiply};