// function
// tái sử dụng tốt 
// Dễ maintain
// Tên function thường bắt đầu bằng động từ
/**
 * 
 * 
 * function tenFunction() {
 * 
 * CÁC HÀNH ĐỘNG SẼ ĐƯỢC THỰC HIỆN
 * 
 * }
 * 
 * 
 * 
 */





// function countNumber() {
//     console.log("1");
//     console.log("2");
//     console.log("3");
//     console.log("4");
//     console.log("5");
// }

// countNumber();

// function sayHello(name) {
//     console.log("Xin chào", name);
// }
// sayHello("Vũ");

// let div1 = document.getElementById("text1");
// div1.innerHTML = "Đây là thẻ div1";
// div1.style.backgroundColor = "red";

// let div2 = document.getElementById("text2");
// div2.innerHTML = "Đây là thẻ div2";
// div2.style.backgroundColor = "green";

// let div3 = document.getElementById("text3");
// div3.innerHTML = "Đây là thẻ div3";
// div3.style.backgroundColor = "yellow";


// function changeDivContent(idElement, contentDiv, bgColor) {
//     let divElement = document.getElementById(idElement);
//     divElement.innerHTML = contentDiv;
//     divElement.style.backgroundColor = bgColor;
// }
// changeDivContent("text1", "Đây là thẻ div1", "red");
// changeDivContent("text2", "Đây là thẻ div 2", "green");
// changeDivContent("text3", "Đây là thẻ div 3", "yellow");


// // Viết chương trình tính giá tiền sản phầm sau khi biết giá sản phầm và phần trăm khuyến mãi

// // 10.000.000, 10% = 10.000.000 - (10/100)*10.000.000
// document.getElementById("btnResult1").onclick = function () {
//     let giaTien = parseInt(document.getElementById("giaTien").value);
//     let phanTram = parseInt(document.getElementById("phanTram").value);
//     tinhGiaKhuyenMai(giaTien, phanTram);
//     let giaSauKhuyenMai1 = tinhGiaKhuyenMai(giaTien, phanTram);
//     document.getElementById("result1").innerHTML = giaSauKhuyenMai1;

// }

// function tinhGiaKhuyenMai(giaTien, phanTram) {
//     let giaSauKhuyenMai = giaTien - (phanTram / 100) * giaTien;
//     return giaSauKhuyenMai;
// }

// // ARROW FUNCTION

// let sayName = (name) => {
//     console.log(name);
// }
// sayName("Vũ");
// Hàm chỉ thực hiện những động trước khi return
// let tinhTienMonAn = (tenMon, giaTien, giamGia) => {
//     let giaTienSauKhiGiamGia = giaTien - giamGia
//     console.log("Món", tenMon, "có giá", giaTienSauKhiGiamGia);
//     return giaTienSauKhiGiamGia;
// }

// let tienMonCom = tinhTienMonAn("Cơm", 10, 2);
// console.log("Tiền Món Cơm: ", tienMonCom);

// tinhTienMonAn("Bún", 12, 2);

// tinhTienMonAn("Cơm tấm", 100, 20);

// let sayHello1 = (name) => {
//     console.log("Xin chào user: ", name);
// };
// sayHello("Hiếu");
// sayHello("Nam");
// sayHello("Vũ");
// sayHello("123456");


let tinhTienCap = (loaiKhacHang, soKetNoi, soKenh) => {
    let tienCap = 0;
    switch (loaiKhacHang) {
        case 'person': {
            let phiHoaDon = 4.5;
            let phiDichVu = 20.5;
            phiThueKenh = 7.5;
            tienCap = phiHoaDon + phiDichVu + phiThueKenh;
            return tienCap;
        }
        case 'group': {
            let phiHoaDon = 15;
            phiKetNoi = 7.5;
            phiKetNoiTren10 = 5;
            phiThueKenh = 50;
            let tienKetNoi = soKetNoi <= 10 ? soKetNoi * phiKetNoi : phiKetNoi * 10 + (soKetNoi - 10) * phiKetNoiTren10;
            tienCap = phiHoaDon + tienKetNoi + soKenh * phiThueKenh;
            return tienCap;
        }
    }
    return tienCap;
}
let tienCap1 = tinhTienCap('person', 0, 5);
console.log("Tiền cáp 1:", tienCap1);
let tienCap2 = tinhTienCap('group', 15, 20);
console.log("Tiền cáp 2: ", tienCap2);