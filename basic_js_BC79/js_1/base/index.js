console.log("Hello BC-79");

// tao bien va gán giá trị

// let name = value

let username = "Ngo Quang Vu" //string
let age = 20; //number
let isLogin = true; //boolean  
let isMarried = null;  //null
let is_married = undefined; //undefined

// Trong js có 5 kiểu dữ liệu cơ bản: string, number, boolean, null, undefined

// in ra giá trị của biến
console.log(username);

// in ra giá trị 
console.log("123", 123, null, false);

// cập nhật giá trị của biến

// let username = "Ngo Quang Vux" //error => không thể khai báo 1 biến 2 lần

username = "Ngo Quang Vuxx";

// toán tử

let n1 = 2 + 2;
console.log("n1:" + n1);

let n2 = 2 - 10;
console.log("n2:" + n2);

let n3 = 10 / 2;
console.log("n3:" + n3);

let n4 = 3 * 5;
console.log("n4:" + n4);

let n5 = 10 % 3;
console.log("n5:" + n5);

// tăng 1 giá trị

let n6 = 10;
n6++;
console.log("n6: " + n6)
++n6;
console.log("n6: " + n6)

let n7 = 10;

let n8 = n7++; //n8=10, n7=11   

let n9 = 10;

let n10 = ++n9; // n10=11, n9=11


let n11 = 10;
//n11 = n11 + 5;
n11 += 5;

// var: khai báo biến kiểu cũ

// khai báo biến 
let a, b, c;

a = 10;
a += a;

console.log(a);

b = ++a + 5;
c = a++ + 5;
console.log(a);
a = 0;
console.log(b);
console.log(c);