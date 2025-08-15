import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router'

export default function Header() {
    let user = useSelector((state) => {
        return state.userSlice;

    });
    return (
        <div>
            <Link className='btn btn-primary' to="/">Home</Link>
            <Link className='btn btn-primary mx-2' to="/login">Login</Link>
            <Link className='btn btn-primary mx-2' to="/redux"> Learn Redux</Link>
            <Link className='btn btn-primary mx-2' to="/exshoe">ExShoe</Link>
            <span className='text-danger'>User: {user.username}</span>
            <Link className='btn btn-primary mx-2' to="/taixiu">Tài Xỉu</Link>
        </div>
    )
}
