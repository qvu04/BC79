import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { upNumberAction } from './redux/numberSlice';
import { downNumberAction } from './redux/numberSlice';

export default function LearnReduxPage() {
    // dùng useSelector để lấy state từ redux
    // dùng useDispatch để gửi action lên redux

    let { number } = useSelector((state) => {
        return state.numberSlice;
    })
    /**
     * let state = useSelector((state) => {
     *  return state.numberSlice;
     * })
     * let number = state.number;
     */
    console.log('✌️numberState --->', number);

    // đẩy action lên redux
    let dispatch = useDispatch();
    let handleUpNumber = () => {
        dispatch(upNumberAction(2));

    }
    let handleDownNumber = () => {
        dispatch(downNumberAction(2));

    }
    return (
        <div className='container'>
            <h2>LearnReduxPage</h2>
            <h3>Number: {number}</h3>
            <button className='btn btn-danger' onClick={handleUpNumber}>Click to up number</button>
            <button className='btn btn-danger' onClick={handleDownNumber}>Click to down number</button>
        </div>
    )
}
