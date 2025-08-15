let numberArr = [2, -5, 6, 8];
document.getElementById("result-numbers").innerHTML = numberArr;
// dùng forEach để duyệt mảng   
numberArr.forEach((item) => {
    console.log("item:", item);
}); 
let getDataForm = () => {
    if (document.getElementById("number").value == "") {
        return;
    }
    console.log("Yes!");
    let number = document.getElementById("number").value * 1;
    numberArr.push(number);
    // reset input
    document.getElementById("number").value = "";
    console.log("numberArr:", numberArr);
    document.getElementById("result-numbers").innerHTML = numberArr;
};
let countPositive = () => {
    let count = 0;
    for (i = 0; i < numberArr.length; i++) {
        if (numberArr[i] > 0) {
            count++;
        }
    }
    document.getElementById("result-count-positive").innerHTML = count;
};
let sumPositive = () => {
    let sum = 0;
    numberArr.forEach((item) => {
        if (item > 0) {
            sum += item;
        }
    })
    document.getElementById("result-sum-positive").innerHTML = sum;
};
let findMaxNumber = () => {
    let max = numberArr[0];
    numberArr.forEach((item) => {
        if (item > max) {
            max = item;
        }
    })
    document.getElementById("result-max").innerHTML = max;
};
let findMinNumber = () => {
    let min = numberArr[0];
    numberArr.forEach((item) => {
        if (item < min) {
            min = item;
        }
    })
    document.getElementById("resutl-min").innerHTML = min;
};
let findLastNumber = () => {
    numberArr.forEach((item) => {
        let last = -1;
        if (item % 2 == 0) {
            last = item;
        } else {
            last = last;
        }
    })


};
let submit = () => {
    // Thêm phần tử vào mảng
    getDataForm();
    // số lượng số Dương
    countPositive();
    // Tổng số Dương
    sumPositive();
    findMaxNumber();
    findMinNumber();
};

