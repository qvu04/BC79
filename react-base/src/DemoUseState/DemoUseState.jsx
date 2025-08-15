import React, { useState } from 'react'

export default function DemoUseState() {
    // useState: là quản lý các data thay đổi trên layout (re-render)
    let [count, setCount] = useState(1);
    // useState trả về 1 mảng gồm 2 phần tử 
    // count: giá trị ~ state
    // setCount: function ~ setState ~ thay đổi giá trị của state
    let handingClick = () => {
        setCount(count + 1);
    }
    // sau khi setState thành công thì component sẽ render lại ~ component sẽ render lai khi state thay đổi
    return (
        <div>
            <h2>DemoUseState</h2>
            <h2>{count}</h2>
            <button onClick={handingClick}>Click</button>
        </div>
    )
}
