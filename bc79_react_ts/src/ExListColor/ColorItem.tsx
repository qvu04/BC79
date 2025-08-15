import React from 'react'

interface Props {
    value: string;
    title?: string; // ? =>  optional property ~ thuộc tính không bắt buộc
    handleChangeColor: (color: string) => void;
}

export default function ColorItem({ value, handleChangeColor }: Props) {

    return (
        <button onClick={() => {
            handleChangeColor(value);

        }} style={{ background: value, padding: "10px 25px ", borderRadius: "4" }}>{value}</button>
    )
}
