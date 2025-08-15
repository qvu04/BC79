let renderTable = () => {
    let contentHTML = "";
    //tải ES7+ về máy
    // anfn ra arrow function
    //ctrl , => bấm chữ quick ngay chỗ strings chọn on
    numberArr.forEach((item) => {
        let trString = `
    <tr>
        <td>${item}</td>
        <td><button onclick = 'remove(${item})' class="btn btn-danger">Xóa</button>
            <button onclick = 'edit(${item})' class="btn btn-success">Sửa</button>
        
        </td>

    </tr>`;
        contentHTML += trString;
    });
    document.getElementById("tbody-numbers").innerHTML = contentHTML;
};
let onSuccess = (message) => {
    Swal.fire({
        text: message,
        icon: 'success',
        confirmButtonText: 'Cool',
        timer: 1000,
      })
}