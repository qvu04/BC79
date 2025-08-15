// spread operator: clone hoặc update object và clone array

let cat1 = {
    color: "black",
};
let cat2 = cat1;
cat2.color = "white";
// khi update cat2 thì cat1 cũng bị thay đổi theo ( dùng chung 1 địa chỉ vùng nhớ)
console.log("cat1: ", cat1);
console.log("cat2: ", cat2);

// để tránh trường hơp này ta dùng spread operator
// cú pháp {...object}
// let cat3 = { ...cat1 };
// cat3.color = "yellow";
// vừa clone object vừa update object
let cat3 = { ...cat1, color: "yellow" };
console.log("Cat1: ", cat1);
console.log('✌️cat3 --->', cat3);

// tương tự với array
let arr1 = [1, 2, 3];

//copy
let arr2 = [...arr1];
// copy và thêm phần tử
let arr3 = [...arr1, 4];
console.log('✌️arr1 --->', arr1);
console.log('✌️arr3 --->', arr3);

// ----------------- Destrcuturing
let dog1 = {
    name: "dog1",
    age: 2,
}

// let name = dog1.name
// let age = dog1.age
// đối với object => trùng tên biến với key
// =>
let { name: dogName, age } = dog1;
// name: dogName = > đổi tên biến từ name sang dogName
console.log('✌️dog1 --->', dog1);

// với array => lấy theo thứ tự
let users = ["Alice", "Bob", "John"];
let [user1, user2, user3] = users;
console.log('✌️users --->', users);

// -----------Object Literals: tạo object nha với key và value giống nhau

let account = "Alice";
let email = "alice@gmail.com";

let newUser = {
    account, // acount: account
    email, // email: email
};

