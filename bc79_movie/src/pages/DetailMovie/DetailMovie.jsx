import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { getDetailMovieService } from '../../api/movieService';
import { Progress } from 'antd';
export default function DetailMovie() {
    let [detailMovie, setDetailMovie] = useState({});
    let params = useParams();
    console.log('✌️params --->', params);
    useEffect(() => {
        getDetailMovieService(params.id)
            .then((result) => {
                console.log('✌️result --->', result);
                let detail = result.data.content;
                setDetailMovie(detail);
            }).catch((err) => {
                console.log('✌️err --->', err);

            });
    }, [])
    const renderDetailMovie = () => {
        return <div className='flex items-center justify-center space-x-20 '>
            <img src={detailMovie.hinhAnh} alt="" />
            <p>{detailMovie.tenPhim}</p>
            <div className='flex items-center justify-center flex-col space-y-3'>
                {""}
                <h2>Đánh giá</h2>
                <Progress type="circle" percent={detailMovie.danhGia * 10} format={() => {
                    return detailMovie.danhGia + " điểm";
                }}
                    strokeWidth={10}
                    size={300}
                />
            </div>
        </div>

    }
    return (
        <div>{renderDetailMovie()}</div>
    )
}
