
document.getElementById("btn-result-1").onclick = function () {
    let soNguyenDuong = document.getElementById("soNguyenDuong").value * 1;
    let result_1 = document.getElementById("result_1");
    let i = 1;
    let count = 0; // đếm số lẻ
    while (i <= soNguyenDuong) {
        if (i % 2 == 1) {
            count++;
        }

        i++;
    }
    result_1.innerHTML = `Số lẻ là: ${count}`;
}