import React, { useEffect, useState } from 'react'
import { getListMovieService } from '../../api/movieService'
import { Card, Popover, Button } from 'antd';
import { Link } from 'react-router';
import { useDispatch } from 'react-redux';
import { hideLoading, showLoading } from '../../components/Loading/redux/loadingSlice';
const { Meta } = Card;
export default function ListMovie() {
    let [listMovie, setListMovie] = useState([]);
    const dispatch = useDispatch();
    useEffect(() => {
        //trước khi gọi api thì bật loading
        // dispatch(showLoading());
        getListMovieService()
            .then((result) => {
                console.log('✌️result --->', result.data);
                // tắt loading khi lấy data từ api thành công
                // dispatch(hideLoading())
                setListMovie(result.data.content)

            }).catch((err) => {
                // tắt loading khi gọi api thất bại
                // dispatch(hideLoading());
                console.log('✌️err --->', err);

            });
    }, [])

    const renderListMovie = () => {
        return listMovie.map((item) => {
            const desc = (<Popover content={<p className='w-80 bg-black text-white p-3 rounded-2xl'>{item.moTa}</p>} >
                <button className='text-blue-500'>Xem thêm</button>
            </Popover>);
            return <Card
                key={item.maPhim}
                hoverable
                // style={{
                //     width: 240,
                // }}
                cover={<img className='h-60 object-cover' alt="example" src={item.hinhAnh} />}
            >
                <Meta title={item.tenPhim} description={desc} />
                <Link to={`/detail/${item.maPhim}`} className='mt-3 !text-red-600'>Xem ngay</Link>
            </Card>
        })

    }
    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6'>{renderListMovie()}</div>
    )
}
