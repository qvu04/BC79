console.log("Hello World");

let logoTag = document.getElementById("logo");

console.log("logo: ", logoTag);

// sửa nội dung của thẻ => innerText
logoTag.innerText = "Hello World!";

// sửa style của the => style

logoTag.style.color = "red";
logoTag.style.backgroundColor = "black";

// dom tới thẻ bằng querySelector

// dom tới thẻ bằng querySelector => trả về 1 thẻ đầu tiên tìm thấy

let titleTag = document.querySelector(".title");
titleTag.style.color = "blue";

// dom tới thẻ button và gắn sự kiện click

let submitBtn = document.querySelector("#btn_submit");

// addEventListener("tên sự kiện", function sẽ chạy khi sự kiện xảy ra)

submitBtn.addEventListener("click", function () {
    // nội dung bên trong function chỉ chạy khi button được click, không chạy khi load trang
    console.log("Button Clicked!");
});