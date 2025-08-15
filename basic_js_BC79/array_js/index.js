// array ~ kiểu dữ liệu mảng ~ reference value

// dùng để lưu trữ nhiều giá trị cùng loại trong 1 biến

// tạo mảng rỗng
let menu = [];

// tạo mảng colors gồm 3 phần tử
let colors = ["red", "green", "blue"];
console.log(colors);

// truy xuất tới 1 phần tử trong mảng =>  dùng index
// index bắt đầu từ 0 
console.log("index 0: ", colors[0]);

// độ dài mảng ~ số lượng phần tử trong mảng
console.log("length: ", colors.length);

//---------------------------------------------------------
//CRUD ~ Create Read Update Delete

// Create ~ thêm phần thử vào mảng
colors.push("yellow");
console.log("colors: ", colors);

//Update ~ cập nhật phần tử trong mảng

colors[0] = "super red";
console.log("colors: ", colors);

//Delete ~ Xóa phần tử ~ splice(index, soLuongPhanTuXoa)
//Xóa phần tử với index = 2 
colors.splice(2, 1);
console.log("colors: ", colors);

//Tìm kiếm phần tử => tìm index => indexOf => trả về index của phần tử đầu tiên tìm thấy, nếu không tìm thấy trả về -1

let index = colors.indexOf("red");
console.log("index: ", index) // -1


index = colors.indexOf("super red");
console.log("index: ", index) // 0

//Duyệt mảng ~ for, forEach, map
for (let i = 0; i < colors.length; i++) {
    let value = colors[i];
    console.log("value:", value);
}




