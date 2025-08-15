let numberArr = [];
getDataForm = () => {
    if (document.getElementById("number").value == "") {
        return;
    }
    let number = document.getElementById("number").value * 1;
    numberArr.push(number);
    document.getElementById("number").value = "";
    document.getElementById("result-numbers").innerHTML = numberArr;
};
//Tổng số dương
sumPositive = () => {
    sum = 0;
    numberArr.forEach((item) => {
        if (item > 0) {
            sum += item;
        }
    })
    document.getElementById("result-sum-positive").innerHTML = sum;
};
//Đếm số dương
numberPositive = () => {
    let count = 0;
    numberArr.forEach((item) => {
        if (item > 0) {
            count++;
        }
    })
    document.getElementById("result-count-positive").innerHTML = count;
};
//Số nhỏ nhất
findMinNumber = () => {
    min = numberArr[0];
    numberArr.forEach((item) => {
        if (item < min) {
            min = item;
        }
    })
    document.getElementById("resutl-min").innerHTML = min;
};
//Số dương nhỏ nhất
findMinPositive = () => {
    min = numberArr[0];
    numberArr.forEach((item) => {
        if (item > 0 && item < min) {
            min = item;
        }
    })
    document.getElementById("resutl-min-positive").innerHTML = min;
};
//Số chẵn cuối cùng
findLastNumber = () => {
    lastNumber = -1;
    numberArr.forEach((item) => {
        if (item % 2 == 0) {
            lastNumber = item;
        } else {
            lastNumber = lastNumber;
        }
    })
    document.getElementById("result-last").innerHTML = lastNumber;
};
//Sắp xếp tăng dần
numberUp = (numberArr) => {
    let arr = numberArr.sort((a, b) => a - b);
    console.log(arr);
    document.getElementById("result-up").innerHTML = arr;

};

submit = () => {
    getDataForm();
    numberPositive();
    sumPositive();
    findMinNumber();
    findMinPositive();
    findLastNumber();
    numberUp(numberArr);
}