import React, { useState } from 'react'
import ColorItem from './ColorItem';

export default function ExListColor() {
    //let colorArr: Array<String> = ["red", "green", "blue"];
    let [activeColor, setActiveColor] = useState<string>("black");
    let colorArr: string[] = ["red", "green", "blue"];
    let renderList = () => {
        return colorArr.map((color, index) => {
            return <ColorItem key={index} value={color} handleChangeColor={handleChangeColor} />
        })

    }
    let handleChangeColor = (value: string) => {
        setActiveColor(value);
    }
    return (
        <div style={{ height: "100vh", background: activeColor }}>{renderList()}</div>
    )
}
