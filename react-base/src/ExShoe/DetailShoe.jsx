import React from 'react'

export default function DeTailShoe({ detailShoe }) {
    return (
        <div>
            <img className='w-96' src={detailShoe.image} alt="" />
            <h2>{detailShoe.name}</h2>
            <h3>{detailShoe.alias}</h3>
            <h3>{detailShoe.price}$</h3>
            <h3>{detailShoe.description}</h3>
            <h3>{detailShoe.quantity}</h3>
        </div>
    )
}
