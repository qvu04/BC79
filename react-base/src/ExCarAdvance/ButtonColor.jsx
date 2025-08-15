import React from 'react'

export default function ButtonColor({ color, handleChangeColor }) {
    return (
        <button onClick={() => {
            handleChangeColor(color);
        }} className='px-10 py-5 rounded border-2 mx-5 text-white  ' style={{ background: color }}>{color}</button>
    )
}
