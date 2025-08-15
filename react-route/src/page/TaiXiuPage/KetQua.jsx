import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { playGameAction, TAI } from './redux/xucXacSlice';

export default function KetQua() {
    let { ketQua } = useSelector((state) => {
        return state.xucXacSlice;
    })
    let dispatch = useDispatch()
    let handlePlayGame = () => {
        let action = playGameAction();
        dispatch(action)

    }
    return (
        <div className='pt-5'>
            <button className='btn btn-warning px-5 py-2' onClick={handlePlayGame}>Play game</button>
            <h1 className='pt-5 display-1 text-center justify-center items-center' style={{

            }}>{ketQua}</h1>
        </div >
    )
}
