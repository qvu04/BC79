import React, { useEffect, useState } from 'react'
import Header from '../../component/Header/Header'
import axios from 'axios'
import { CYBER_TOKEN } from '../../api/config'
import { Link } from 'react-router'
export default function HomePage() {
    let [list, setList] = useState([]);
    let fetchMovie = () => {
        axios({
            url: "https://movienew.cybersoft.edu.vn/api/QuanLyPhim/LayDanhSachPhim?maNhom=GP01",
            method: "GET",
            headers: {
                TokenCybersoft: CYBER_TOKEN,
            }
        })
            .then((result) => {
                console.log('✌️result --->', result.data.content);
                let list = result.data.content;
                setList(list);
            })
            .catch((err) => {
                console.log('✌️err --->', err);

            });

    }
    let renderMovie = () => {

        return list.map((item, index) => {
            return <div key={index} className='col-2'>
                <p>{item.tenPhim}</p>
                <img style={{ height: 302, objectFit: "cover" }} className='w-100' src={item.hinhAnh} alt="" />
                <Link to={`/detail/${item.maPhim}`} className='btn btn-danger'>
                    Detail
                </Link>
            </div>
        })

    }
    useEffect(() => {
        console.log("UseEffect HomePage");
        fetchMovie();
    }, [])
    // nếu useEffect đi kèm với array [] => chỉ chạy 1 lần duy nhất
    return (
        <div>
            {/* <Header /> */}
            HomePage
            <div className='row'>{renderMovie()}</div>

        </div>
    )
}

// tạo 1 page: quy định url, tạo 1 component
