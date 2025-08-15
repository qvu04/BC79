//typescript => javascript + types

let number = 20;

// number = "John" => lỗi  

console.log('✌️number --->', number);

// khi khai báo biến có kiểu dữ liệu là number => chỉ có thể update bằng number

let account: string = "admin";
account = "user";

let isLogin: boolean = true; //boolean
let isMarried: null = null;
let is_married: undefined = undefined;

// interface => mô tả object

interface Student {
    name: String;
    age: number;
}

let sv1: Student = { // phải khai báo đủ key
    name: "John",
    age: 10,
}

let sv2: Student = { // phải khai báo đủ key không sẽ bị lỗi
    name: "Anie",
    age: 20,
}

//array => Array<type>
let numbers: Array<number> = [1, 2, 3, 4, 5];
let booleans: Array<boolean> = [true, false, true, false];
let listStudent: Array<Student> = [sv1, sv2, { name: "Nguyen Van C", age: 32 }];

// function type ~ mô tả tham số và kết quả trả về  của function(params, return)

/**
 * function name(): return type {
 *  }
 */

function sayHello(name: String) {
    console.log('✌️name --->', name);
}
sayHello("Nguyễn Văn A");
//sayHello(123) => Lỗi => name phải là String


function sum(a: number, b: number): [number, number] { // phải khái báo kiểu dữ liệu đúng và truyền vào params phải đúng thì mới không bị lỗi
    //return a+b;
    //return "ok";
    return [2, 2];
}

sum(1, 2);
// sum("1", 2 ) // lỗi => a phải là number

// union type => tạo 1 biến có thể chứa nhiều kiểu dữ liệu khác nhau   
//number | string
let idMovie: number | string = 123;
idMovie = "123";
// any type => không kiểm tra kiểu dữ liệu  
let someValue: any = 123;
someValue = "123";
someValue = true;
