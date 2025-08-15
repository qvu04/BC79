// api ~ axios ~ setTimout ~ bất đồng bộ   

// đồng bộ: code chạy từ trên xuống dưới
console.log(2);

console.log(1);
// bất đồng bộ: code đồng bộ sẽ chạy xong rồi mới chạy không đồng bộ

// 1s = 1000ms
setTimeout(() => {
    console.log(3);
}, 1000)
console.log(4);

// event loop: call stack, callback queue, web api

let url = "https://677c0b8720824100c07baceb.mockapi.io/product";

// promise: 3 trạng thái: pending, resolve, reject
// resolve: thành công
// reject: thất bại
// pending: khoảng thời gian chạy từ máy user => server & server => user

axios
    .get(url)
    .then((result) => {
        // gọi api thành công
        console.log("result:", result);
    })
    // gọi api thất bại
    .catch((error) => {
        console.log(error);
    });

// cách 2
axios({
    method: "GET",
    url: url,
})
    .then((result) => {
        // gọi api thành công
        console.log("result:", result);
    })
    // gọi api thất bại
    .catch((error) => {
        console.log(error);
    });
