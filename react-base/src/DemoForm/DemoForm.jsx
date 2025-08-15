import React, { useState } from 'react'

export default function DemoForm() {
    let [title, setTitle] = useState("yes");
    let [user, setUser] = useState({
        username: "",
        password: "",
    });
    let handleChangTitle = (e) => {
        console.log("event: ", e)
        // e.target => trả về element đang xảy ra sự kiện
        let value = e.target.value;

        console.log('✌️value --->', value);
        setTitle(value);
    }
    let handleChangUser = (e) => {
        let value = e.target.value;
        let name = e.target.name;
        // tao bản sao object => update key của object => setState
        let newUser = { ...user, [name]: value }
        // newUser[name] = value;
        console.log('✌️value --->', e.target.name);
        setUser(newUser);
    }
    return (
        <div>
            <h2>Form</h2>
            <input className='border-2' type="text" value={title} onChange={handleChangTitle} />
            <div>
                <input type="text" placeholder='username' name='username' value={user.username} onChange={handleChangUser} />
                <input type="text" placeholder='password' name='password' value={user.password} onChange={handleChangUser} />
            </div>
        </div>
    )
}

// update key của object: 2 cách
// let cat = {
//     color: black,
// };

// // cách 1
// cat.color = "white";

// // cách 2
// let key = "color";
// cat[key] = "brown";
