import React from 'react'

export default function ItemShoe({ dataShoe, handleChangeShoe, handleAddToCart }) {
    return (
        <div className='flex flex-col p-10 border-2 border-black rounded '>
            <img className='w-2/3 mx-auto' src={dataShoe.image} alt="" />
            <h2 className='text-xl font-bold'>{dataShoe.name}</h2>
            <h3 className='font-bold'>{dataShoe.price}$</h3>
            <div>
                <button onClick={() => {
                    handleChangeShoe(dataShoe)

                }} className='bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded'>View Detail</button>

                <button onClick={() => {
                    handleAddToCart(dataShoe);

                }} className='bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded'>Add to cart</button>
            </div>
        </div>

    )
}
