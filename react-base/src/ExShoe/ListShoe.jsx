import React from 'react'
import { listShoe } from './dataShoe';
import ItemShoe from './ItemShoe';

export default function ListShoe({ setDetailShoe, handleAddToCart }) {
    let renderListShoe = () => {
        return listShoe.map((shoe, index) => {
            return <ItemShoe key={index} dataShoe={shoe} handleChangeShoe={setDetailShoe} handleAddToCart={handleAddToCart} />
        })
    }
    return (
        <div className='grid grid-cols-4 gap-5'>{renderListShoe()}</div>
    )
}
