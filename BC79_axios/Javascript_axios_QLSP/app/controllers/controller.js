
let renderProduct = (productArr) => {
    let contentHTML = "";
    productArr.reverse().forEach((product) => {
        let tr = `<tr>
                    <td>${product.id}</td>         
                    <td>${product.tenSp}</td>
                    <td>${product.gia}</td>
                    <td>${product.hinhAnh}</td>
                    <td>${product.moTa}</td>
                    <td>
                    <button onclick='deleteProduct(${product.id})' w='btn btn-danger'>Xóa</button>
                    <button onclick='editProduct(${product.id})' class='btn btn-dark'>Sửa</button>
                    </td>
                    </tr>`
        contentHTML += tr;

        document.getElementById("tblDanhSachSP").innerHTML = contentHTML;
    })
}

let showDataForm = (product) => {
    document.getElementById("TenSP").value = product.tenSp;
    document.getElementById("GiaSP").value = product.gia;
    document.getElementById("HinhSP").value = product.hinhAnh;
    document.getElementById("loaiSP").value = product.moTa;
}
let getDataForm = () => {
    let tenSp = document.getElementById("TenSP").value;
    let gia = document.getElementById("GiaSP").value * 1;
    let hinhAnh = document.getElementById("HinhSP").value;
    let moTa = document.getElementById("loaiSP").value;
    let product = {
        tenSp: tenSp,
        gia: gia,
        hinhAnh: hinhAnh,
        moTa: moTa,
    };
    return product;
}

let turnOnLoading = () => {
    document.getElementById("loading").style.display = "block";
}

let turnOffLoading = () => {
    document.getElementById("loading").style.display = "none";
}