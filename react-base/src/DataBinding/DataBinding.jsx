import React, { useState } from 'react'
// Data Binding ~ đưa 1 biến / function vào HTML
// Thông qua dấu {}
export default function DataBinding() {
    let [isShow, setIsShow] = useState(true);
    // isShow =  true => img hiện
    let title = "Tết 2025";
    let imgSrc = "https://savingbooking.com/wp-content/uploads/2024/10/con-bao-nhieu-ngay-nua-den-tet-nguyen-dan-2025-savingbooking.jpg"
    let handleToggleImg = () => {
        setIsShow(!isShow);
    };
    let renderBanner = () => {
        if (isShow == true) {
            return <img className='w-64' src={imgSrc} alt="" />
        }
    };

    // toán tử 3 ngôi
    return (
        <div>
            <h2>DataBinding</h2>
            <h1>{title}</h1>
            {/* cách 1 */}
            {isShow ? renderBanner() : ""}
            {/* cách 2 */}
            {isShow && renderBanner()}
            <button onClick={handleToggleImg} className="button hover:bg-orange-500">click</button>
        </div>
    )
}
// yêu cầu: khi click vào button thì sẽ lần lượt ẩn/hiện img
// renderBanner() => đúng => gọi function chạy
// renderBanner => sai => không gọi function chạy