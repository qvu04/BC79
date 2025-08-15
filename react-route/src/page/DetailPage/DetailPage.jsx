import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { CYBER_TOKEN } from '../../api/config';

export default function DetailPage() {
    // dùng hook useParams để lấy tham số từ url
    let [detail, setDetail] = useState({});
    let params = useParams();
    let { idMovie } = params;
    let fetchDetail = () => {
        axios({
            url: `https://movienew.cybersoft.edu.vn/api/QuanLyPhim/LayThongTinPhim?MaPhim=${idMovie}`,
            method: "GET",
            headers: {
                TokenCybersoft: CYBER_TOKEN,
            }
        })
            .then((result) => {
                console.log('✌️result --->', result.data.content);
                let detailMovie = result.data.content;
                setDetail(detailMovie);
            }).catch((err) => {
                console.log('✌️err --->', err);
            });

    }
    console.log("params: ", params)
    useEffect(() => {
        fetchDetail()

    }, []);
    return (
        <div>
            <img src={detail.hinhAnh} alt="" className='w-25' />
            <p>{detail.tenPhim}</p>
            <p>{detail.moTa}</p>
        </div>

    )
}
