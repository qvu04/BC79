import React, { useState } from 'react'

export default function Excar() {
    // với hình để trong thư mục public thì sẽ dẫn đường dẫn từ file index.html
    let [color, setColor] = useState("red");
    return (
        <div>
            <h2>Excar</h2>
            <img src={`./public/CarBasic/products/${color}-car.jpg`} className='w-96' alt="" />
            <div>
                <button onClick={() => {
                    setColor("red")
                }} className="button bg-red-500">Red</button>
                <button onClick={() => {
                    setColor("black")
                }} className="button bg-black">Black</button>
                <button onClick={() => {
                    setColor("silver")
                }} className="button bg-gray-500">Silver</button>
            </div>
        </div>
    )
}
