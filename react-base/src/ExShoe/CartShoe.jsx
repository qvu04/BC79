import React from 'react'

export default function CartShoe({ cart, handleDelete }) {

    let renderCart = () => {
        return cart.map((item, index) => {
            return (
                <tr key={index}>
                    <td>{item.name}</td>
                    <td>{item.price}</td>
                    <td>
                        <img className='w-20' src={item.image} alt="" />
                    </td>
                    <td>{item.total}</td>
                    <td>
                        <button onClick={() => {
                            handleDelete(item.id)
                        }} className='bg-red-500 text-white p-1'>Delete</button>
                    </td>
                </tr>
            )
        })

    }
    return (
        <div className='flex-grow p-5 border-2 border-black ml-5'>
            <table className='w-full text-xl'>
                <thead className='bg-gray-400'>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Image</th>
                        <th>Total</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {renderCart()}
                </tbody>
                {cart.length == 0 && <p className='text-red-500'>No item in Cart</p>}
            </table>
        </div>
    )
}
