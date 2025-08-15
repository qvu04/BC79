import { message } from 'antd';
import axios from 'axios'
import React, { useState } from 'react'
let classInput = "w-96 border-black border-2 my-3 block "
let classButton = "bg-blue-500 text-white p-2 rounded-md"
let token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA3OSIsIkhldEhhblN0cmluZyI6IjAzLzA5LzIwMjUiLCJIZXRIYW5UaW1lIjoiMTc1Njg1NzYwMDAwMCIsIm5iZiI6MTcyOTcwMjgwMCwiZXhwIjoxNzU3MDA1MjAwfQ.nPo29RkxTkE_C16RhJnxw90M3v3cu3Ur91a47F5epxA";
export default function ExFormApi() {
    let [user, setUser] = useState({
        username: " kkmk25",
        password: "Adm08",
    })
    let handleLogin = (event) => {
        // dùng preventDefault để ngăn reload trang
        // event.preventDefault();
        event.preventDefault();
        console.log(user);
        // gọi api login
        let apiUrl = "https://movienew.cybersoft.edu.vn/api/QuanLyNguoiDung/DangNhap";
        // axios({
        //     url: apiUrl,
        //     method: "POST",
        //     data: {
        //         taikhoan: user.username,
        //         matkhau: user.password,
        //     },
        //     headers: {
        //         TokenCybersoft: token,
        //     }
        // })
        axios.post(
            apiUrl,
            {
                taikhoan: user.username,
                matkhau: user.password,
            },
            {
                TokenCybersoft: token,
            }
        )
            .then((result) => {
                console.log('✌️result --->', result);
                message.success("Login success")
            })
            .catch((err) => {
                console.log('✌️err --->', err);
                message.error("Login fail")
            });
    }
    // khi dùng thẻ form chứa button thì khi click button sẽ reload lại trang => dùng preventDefault để ngăn reload
    let handleChangUser = (e) => {
        let { name, value } = e.target;
        let newUser = { ...user, [name]: value }
        setUser(newUser);
    }
    // gắn onSubmit cho form => hỗ trợ khi ấn enter sẽ submit form
    return (
        <div>
            <form onSubmit={handleLogin}>
                <input type="text" name='username' placeholder='Tài khoản' value={user.username} className={classInput} onChange={handleChangUser} />
                <input type="password" name='password' placeholder='Mật khẩu' value={user.password} className={classInput} onChange={handleChangUser} />
                <button className={classButton}>Login</button>
            </form>
        </div>
    )
}
