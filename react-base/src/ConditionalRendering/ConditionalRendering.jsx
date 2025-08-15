import { useState } from "react"
import React from 'react'
// render dựa trên điều kiện
export default function ConditionalRendering() {
    let [isLogin, setIsLogin] = useState(false)
    //let isLogin = false;

    if (isLogin == false) {
        // chưa đăng nhập
        return (
            <div>
                <button onClick={() => {
                    setIsLogin(true);
                }}>Login</button>
                <p>Chưa đăng nhập</p>
            </div>
        )
    } else {
        // đã đăng nhập
        return (
            <div>
                <button onClick={() => {
                    setIsLogin(false);
                }}>Logout</button>
                <p>Đã đăng nhập</p>
            </div>
        )
    }
    return (
        <div>ConditionalRendering</div>
    )
}
