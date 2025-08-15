import React from 'react'
import { I_Todo } from './type'

interface Props {
    data: I_Todo;
    handleRemove: (id: number) => void
    handleChangeComplete: (id: number) => void
}
export default function Item({ data, handleRemove, handleChangeComplete }: Props) {
    return (
        <div
            style={{
                padding: "10px",
                margin: "10px 0",
                border: "1px solid #ccc",
                display: "flex",
                justifyContent: "space-between",
            }}
        >
            <p>
                <input onChange={() => {
                    handleChangeComplete(data.id);
                }} type="checkbox" checked={data.completed} />
                <span>{data.title}</span>
            </p>
            <button onClick={() => {
                handleRemove(data.id)

            }} className='btn btn-danger'>Remove</button>
        </div>
    )
}
