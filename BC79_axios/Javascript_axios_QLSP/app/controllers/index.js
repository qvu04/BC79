/**
 * GET: lấy tất cả sản phẩm
 * GET:/id: lấy chi tiết sản phẩm theo id
 * POST => thêm sản phẩm
 * PUT:/id => cập nhật sản phẩm theo id
 * DELETE:/id => xóa sản phẩm theo id
 */

// lấy tất cả sản phẩm từ server và render ra view
const BASE_URL = "https://677c0b8720824100c07baceb.mockapi.io/product";

let fetchProduct = () => {
    // bật loading
    turnOnLoading();
    axios.get(BASE_URL)
        .then((result) => {
            let list = result.data
            // lấy dữ liệu từ server thành công
            renderProduct(list)
            // tắt loading
            turnOffLoading();
        })
        .catch((error) => {
            turnOffLoading();
            console.log("Error:", error)
        })

}
// khi user load trang
fetchProduct();

let deleteProduct = (id) => {
    // bật loading
    turnOnLoading();
    axios
        .delete(`${BASE_URL}/${id}`)
        .then((result) => {
            //gọi lại api mới nhất từ server
            fetchProduct();
            console.log("Xóa thành công", result);
            // tắt loading

        })
        .catch((error) => {
            turnOffLoading();
            console.log("Xóa thất bại", error);
        })
};

let createProduct = () => {
    let product = getDataForm();
    // gửi object lên server
    // axios.post(url, data gửi lên server)
    axios.post(BASE_URL, product)
        .then((result) => {
            console.log("Thêm thành công", result);
            // tắt modal
            $("#myModal").modal("hide");
            // gọi lại api dữ liệu mới nhất từ server sau khi thêm
            fetchProduct();
        })
        .catch((error) => {
            console.log("Thêm thất bại", error);
        })

}
let idProductEdit = null;
let editProduct = (id) => {
    // lưu lại id sản phẩm cần sửa
    idProductEdit = id;
    console.log("id:", id);
    // gọi api lấy dữ liệu sản phẩm theo id
    axios.get(`${BASE_URL}/${id}`)
        .then((result) => {
            console.log("Gọi chi tiết sản phẩm thành công", result.data);
            showDataForm(result.data);
            $("#myModal").modal("show");
        }).catch((err) => {
            console.log("Gọi chi tiết sản phẩm thất bại", err);
        });
}
// cách 1
let updateProduct = () => {
    console.log("idProducEdit", idProductEdit);
    let product = getDataForm();
    axios.put(`${BASE_URL}/${idProductEdit}`, product)
        .then((result) => {
            // cập nhật thành công
            // tắt modal
            $("#myModal").modal("hide");
            // gọi lại api
            fetchProduct();

        }).catch((err) => {

        });
}

// let updateProductCopy1 = () => {
//     console.log("idProducEdit", idProductEdit);
//     let product = getDataForm();
//     axios.put(`${BASE_URL}/${idProductEdit}`, product)
//         .then((result) => {
//             // cập nhật thành công
//             // tắt modal
//             $("#myModal").modal("hide");
//             // gọi lại api
//             fetchProduct();

//         }).catch((err) => {

//         });
// }
// // cách 2
// let updateProductCopy2 = () => {
//     console.log("idProducEdit", idProductEdit);
//     let product = getDataForm();
//     axios({
//         method: "PUT",
//         url: `${BASE_URL}/${idProductEdit}`,
//         data: product,
//     })
//     .then((result) => {
//         // cập nhật thành công
//         // tắt modal
//         $("#myModal").modal("hide");
//         // gọi lại api
//         fetchProduct();

//     }).catch((err) => {

//     });
// };

let updateProductCopy = async () => {
    console.log("idProducEdit", idProductEdit);
    let product = getDataForm();
    let result = await axios.put(`${BASE_URL}/${idProductEdit}`, product)
    console.log("result:", result.data)
        .then((result) => {
            // cập nhật thành công
            // tắt modal
            $("#myModal").modal("hide");
            // gọi lại api
            fetchProduct();

        }).catch((err) => {

        });

}


