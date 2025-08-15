// export thường: dùng nhiều lần, khi import phải đặt tên giống như khi export
export let title = "get_data";
export let sayHello = () => {
    console.log("Hello");
}

// export default: chỉ dùng 1 lần, khi import có thể đặt tên bất kỳ và không cần dấu {}
let numbers = [1, 2, 3, 4, 5];
export default numbers;
