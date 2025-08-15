import React, { useEffect, useState } from 'react'
import Card from './Card';
// useEffect: componentDidMount, componentDidUpdate, componentWillUnmount
// conponentDidMount: component đã được render lần đầu tiên => dependency = [] ~ chỉ chạy 1 lần duy nhất sau lần render đầu tiên
// componentDidUpdate: component được render lại => dependency = [variable] => có thể chạy nhiều lần
// conponentWillUnmount: component sẽ bị xóa khỏi layout => return function => chạy duy nhất 1 lần
/**
 * useEffect(callback, [dependency])
 * callback: function tùy ý
 * dependency: mảng chứa các biến, khi dependency thay đổi thì useEffect sẽ chạy lại
 */

export default function LearnHook() {
    let [number, setNumBer] = useState(0);
    useEffect(() => {
        console.log("useEffect");
    }, [number]);
    console.log("render");
    return (
        <div>
            <h1>LearnHook</h1>
            <h1>{number}</h1>
            <button className='bg-blue-500' onClick={() => {
                setNumBer(number + 1);
            }}>Increase</button>
            {number < 5 && <Card number={number} />}
        </div>
    )
}
