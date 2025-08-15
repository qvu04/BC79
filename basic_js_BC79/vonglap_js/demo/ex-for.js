let inSoChanLe = () => {
    console.log("In số chẵn lẻ từ 1 đến 100");
    let stringChan = "";
    let stringLe = "";
    for (i = 0; i <= 100; i++) {
        if (i % 2 == 0) {
            stringChan = stringChan + i + "";
        } else {
            stringLe = stringLe + i + "";
        }
    }
    console.log("Số chẵn là: ", stringChan);
    console.log("Số lẻ là: ", stringLe);
}
inSoChanLe();

let tongSoChan = () => {
    console.log("Tính tổng các số chẵn từ 1 đến n với n = 2024")
    let n = 2024;
    sum = 0;
    for (i = 0; i <= n; i++) {
        if (i % 2 == 0) {
            sum += i;
        }
    }
    console.log("Tổng số chẵn: ", sum.toLocaleString());
}
tongSoChan();

let demSoChiaHetChoBa = () => {
    console.log("Có bao nhiêu số chia hết cho 3 từ 0-1000");
    let count = 0;
    for (i = 0; i <= 1000; i++) {
        if (i % 3 == 0) {
            count++;
        }
    }
    console.log("Số chia hết cho 3: ", count);
}
demSoChiaHetChoBa();

let timSoNguyenDuongNhoNhat = () => {
    console.log("Tìm số nguyên dương nhỏ nhất sao cho 1+2+...+n  > 1000")
    let sum = 0;
    let result = null;
    for (let i = 1; sum <= 1000; i++) {
        sum += i;
        result = i;
    }
    console.log("result: ", result);
}
timSoNguyenDuongNhoNhat();
