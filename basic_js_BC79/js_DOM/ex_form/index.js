// dùng js dom tới thẻ input

let username = document.querySelector("#txt_username");
let password = document.querySelector("#txt_password");
let national = document.querySelector("#national");
// dùng js để điền dữ liệu vào các thẻ input

username.value = "admin";


let submitLogin = document.querySelector(".btn_submit");

submitLogin = addEventListener("click", function () {
    console.log("Success!");
    let usernameValue = username.value;
    let passwordValue = password.value;
    let nationalValue = national.value;
    let message = `UserName: ${usernameValue} - Password:${passwordValue} `
    //console.log(message);
    let result = document.querySelector("#result");
    result.innerHTML = `<h3 style='color:blue'>${message}</h3> - National: ${nationalValue} `;

});