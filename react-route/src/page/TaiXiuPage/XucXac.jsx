import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { luaChonAction, TAI, XIU } from './redux/xucXacSlice';

export default function XucXac() {
    let { mangXucXac } = useSelector((state) => {
        return state.xucXacSlice;
    });
    let { luaChon } = useSelector((state) => {
        return state.xucXacSlice;
    })
    let dispatch = useDispatch()
    let handleLuaChon = (luaChon) => {
        let action = luaChonAction(luaChon);
        dispatch(action)
        console.log('✌️luaChon --->', luaChon);
    }
    console.log('✌️mangXucXac --->', mangXucXac);
    let renderMangXucXac = () => {
        return mangXucXac.map((item, index) => {
            return (
                <img key={index} src={`./public/game_xuc_xac/${item}.png`} style={{ width: 100, margin: "0 20px", }} alt="" />
            )
        })

    }
    return (
        <div className='flex justify-center'>
            <button onClick={() => {
                handleLuaChon(TAI);

            }}
                className='btn btn-danger p-5'
                style={{
                    transitionDuration: "3s",
                    transform: luaChon === TAI ? "scale(1.5)" : "scale(1)",
                }}
            >Tài</button>
            <div className='flex justify-center items-center mx-5'>
                {renderMangXucXac()}
            </div>
            <button onClick={() => {
                handleLuaChon(XIU);

            }} className='btn btn-dark p-5'
                style={{
                    transitionDuration: "3s",
                    transform: luaChon === XIU ? "scale(1.5)" : "scale(1)",
                }}
            >Xỉu</button>

        </div>
    )
}
