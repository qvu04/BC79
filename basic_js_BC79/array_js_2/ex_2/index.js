//tải ES7+ về máy
// anfn ra arrow function
//ctrl , => bấm chữ quick ngay chỗ strings chọn on
/**
 * thêm : push
 * xóa: splice(index, 1)
 * sửa: tìm vị trí  => indexOf => update - arr[index] = newValue
 */
// tạo mảng để lưu trữ các số
let numberArr = [];
// tạo biến lưu vị trí cần sửa
let indexEdit = null;
let submit = () => {
    //thêm số vào mảng
    let number = document.getElementById("number").value * 1;
    numberArr.push(number);
    console.log(numberArr);
    renderTable();
    // clear giá trị user nhập vào
    resetInput();

};
let remove = (item) => {
    // tìm vị trí số cần xóa
    let index = numberArr.indexOf(item);
    numberArr.splice(index, 1);
    // render lại giao diện
    console.log(item);
    renderTable();
    // Thông báo thành công
    onSuccess("Xóa thành công!");
}

let resetInput = () => {
    document.getElementById("number").value = "";
}
let edit = (item) => {
    // tìm vị trí
    let index = numberArr.indexOf(item);
    // lưu giá trị cần sửa để thực hiện update  
    indexEdit = index;
    // đưa giá trị vào input
    document.getElementById("number").value = numberArr[index];
}
let update = () => {
    // lấy giá trị
    let number = document.getElementById("number").value * 1;
    console.log(number);
    // dùng vị trí để lưu khi click nút sửa để update
    numberArr[indexEdit] = number;
    renderTable();
};

/**
 *  let content =
 *  <tr>
               <td>1</td>
               <td>
               <button>Xóa</button>
               </td>
    </tr>

    <tr>
               <td>2</td>
               <td>
               <button>Xóa</button>
               </td>
    </tr>
 */