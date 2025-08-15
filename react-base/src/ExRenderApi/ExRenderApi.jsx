import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function ExRenderApi() {
    let [data, setData] = useState([]);
    console.log('✌️data --->', data);
    // gọi API lấy data từ server => setState
    let fetchApi = () => {
        axios.get("https://api.tiki.vn/raiden/v2/menu-config?platform=desktop")
            .then((result) => {
                console.log('✌️result --->', result.data.menu_block.items);
                let list = result.data.menu_block.items;
                // setState => render lại component => chạy lại line 6
                setData(list)
            }).catch((err) => {
                console.log('✌️err --->', err);

            });
    }
    // lấy data từ state data => render ra giao diện
    let renderList = () => {
        return data.map((item, index) => {
            return <div key={index} className='flex'>
                <img className='w-20' src={item.icon_url} alt="" />
                <h2>{item.text}</h2>
            </div>
        });
    }
    // khi load trang thì gọi api 1 lần ( vì [] rỗng )
    useEffect(() => {
        fetchApi();
    }, [])
    // render lần đầu
    return (
        <div>
            <button onClick={fetchApi}>Click to get API</button>
            <div className='p-5 text-sm'>{renderList()}</div>
        </div>
    )
}

// render lần đầu => chạy useEffect => gọi api => setState => render lại component => layout hiển thị danh sách dựa trên dữ liệu từ api

// 1 số hook cơ bản: useEffect, useMemo, useCallBack, memo

// tìm hiểu kĩ shallow compare và deep compare

// shallow copy and deep copy

// real dom vs virtual dom

// re-render vs re-paint

//life cycle trong react