//boolean: true, false
//let isLogin = true; //false

// toán tử == (so sánh bằng) ==: so sánh giá trị
let number_1 = 10;
let number_2 = 10;

let result = number_1 == number_2;
console.log(result);

// ===: so sánh chặt chẽ, so sánh cả giá trị và kiểu dữ liệu
let number_3 = 6;
let number_4 = 6;

let result_2 = number_3 === number_4;
console.log(result_2);

// toán tử != so sánh khác (chỉ so sánh giá trị)

let number_5 = 10;
let number_6 = 8;

let result_3 = number_5 != number_6;
console.log(result_3);

// !== so sánh khác (so sáng giá trị và kiểu dữ liệu)

let number_7 = 10;
let number_8 = "10";

let result_4 = number_7 !== number_8;
console.log(result_4)

// so sánh lớn hơn (>)
let number_9 = 10;
let number_10 = 5;
console.log(number_9 > number_10);

// so sánh lớn hơn hoặc bằng (>=)
let number_13 = 5;
let number_14 = 10;
console.log(number_13 >= number_14);



//so sánh bé hơn(<)
let number_11 = 5;
let number_12 = 10;
console.log(number_11 < number_12);

// so sánh bé hơn hoặc bằng (<=)
let number_15 = 10;
let number_16 = 10;

console.log(number_15 <= number_16);

// toán tử và (&&) => chỉ cần 1 thằng false => thì cả biểu thức false

let A = true;
let B = false;
let C = true;

let result_9 = A && B && C; //false
console.log(result_9);

// toán tử hoặc (||)

let D = true;
let E = false;
let F = false;

let result_10 = D || E || F;
console.log(result_10);

// toán tử ! phủ định

let bt_1 = true;
console.log(!!bt_1); //false


// bt nhỏ
let bt1 = 5 < 9; //true
let bt2 = 5 == "5";// true
let bt3 = 10 === "10";//false

let result_13 = bt1 && bt2 && bt3; // toán tử &&
console.log(result_13); // => false

// cú pháp if

/** 
 if(biểu thức điều kiện) {
 //hành động được thực hiện
 } 
**/

if (2 > 1) {
    console.log("2 lớn hơn 1");
}

let today = 3;
if (today === 3 || today === 5) {
    console.log("Hôm nay đi học và làm bài tập");
}

// cú pháp if-else

/*
if(điều kiện) {
biểu thức
}else{
biểu thức
}
*/
if (5 > 7) {
    console.log("5 lớn hơn 7");
} else {
    console.log("5 nhỏ hơn 7");
}

// BT: kiểm tra xem bé có ddue tuổi vào lớp 1 không? (age >= 6)

let kiemTraTuoi = document.querySelector("#btnCheckAge");
let ketQua = document.querySelector("#resultAge");

kiemTraTuoi = addEventListener("click", function () {
    let age = parseInt(document.querySelector("#age").value);
    if (age >= 6) {
        ketQua.innerHTML = `Bé đủ tuổi để đi học lớp 1`;
    } else {
        ketQua.innerHTML = `Bé không đủ tuổi vào lớp 1`;
    }
})

// if else, else if
/*
if(điều kiện) {
biểu thức điều kiện đúng
}else if(điều kiện){
biểu thức điều kiện đúng
}else{
biểu thức điều kiện sai
}
*/

const numberAge = 10;

if (numberAge === 10) {
    console.log("Mười Tuổi");
} else if (numberAge === 20) {
    console.log("Hai Mươi Tuổi");
} else if (numberAge === 30) {
    console.log("Ba mươi tuổi");
} else {
    console.log("Tuổi không xác định");
}

/*
Viết chương trình cho người dùng nhập điểm của học sinh vào và kiểm tra học sinh được hạng gì?

-Yếu: 0 - 20
-Trung Bình: 21 - 40
-Khá: 41-60
-Giỏi: 61-80
-Xuất Sắc: 81-100
*/
const pointOfStudent = 90;

if (pointOfStudent >= 0 && pointOfStudent <= 20) {
    console.log("Học sinh Yếu!");
} else if (pointOfStudent >= 21 && pointOfStudent <= 40) {
    console.log("Học sinh Trung Bình!");
} else if (pointOfStudent >= 41 && pointOfStudent <= 60) {
    console.log("Học sinh Khá!");
} else if (pointOfStudent >= 61 && pointOfStudent <= 80) {
    console.log("Học sinh Giỏi!");
} else {
    console.log("Học sinh Xuất Sắc!");
}

// switch case sử dụng khi biết trước những giá trị cố định

const numberAge_1 = 25;

switch (numberAge_1) {
    case 10:
        console.log("Mười tuổi");
        break;
    case 20:
        console.log("Hai mươi tuổi");
        break;
    case 30:
        console.log("Ba mươi tuổi");
        break;
    default:
        console.log("Tuổi không xác định");
        break;
}

//toán tử 3 ngôi
// biểu thức điều kiện ? giá trị nếu bt đúng : giá trị nếu bt sai
let result_14 = 5 > 7 ? "5 lớn hơn 7" : "5 nhỏ hơn 7"
console.log(result_14);