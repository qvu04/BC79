//tsrfc
import React, { useState } from 'react'

export default function ExNumber() {
    let [number, setNumber] = useState<number>(0);
    //():void => return khi không có giá trị trả về
    const handlePlusNumber = (): void => {
        setNumber(number + 1);
    }
    return (
        <div>
            <h1>{number}</h1>
            <button onClick={handlePlusNumber}>Plus</button>
        </div>
    )
}
