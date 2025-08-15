import React from 'react'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router'
import { CheckDesktop, CheckTablet } from '../../HOC/ResponsiveCustom';
import LoginTabletAndMobile from './LoginTabletAndMobile/LoginTabletAndMobile';

export default function Header() {
    // Lấy user từ redux
    const { user } = useSelector((state) => state.userSlice)
    let navigate = useNavigate();
    const handleLogout = () => {
        // đưa user về Login
        navigate("/login")
        window.location.href = "/login";
        // xóa data dưới localStorage
        localStorage.removeItem("USER");
    }
    return (
        <div className='flex justify-around items-center'>
            <Link className="text-2xl mr-5 font-black text-red-500 animate-bounce inline-block" to="/">Home</Link>
            <div>
                {/* {user && (
                <h2 className='text-green-700 font-black text-lg'>{user.hoTen}</h2>
            )} */}
                <div className='flex space-x-5'>
                    <h2 className='text-green-700 font-black text-lg'>{user?.hoTen}</h2>
                    {user && (
                        <span onClick={handleLogout} className='text-green-700 font-black text-lg'>Logout</span>
                    )}
                </div>
                {
                    user && <Link to="/info" className='bg-purple-500 text-white rounded'>Thông tin cá nhân</Link>
                }

                {!user && (
                    <>
                        <CheckDesktop>
                            <Link className="text-xl font-black text-black animate-bounce inline-block" to="/login">Login</Link>
                        </CheckDesktop>
                        <CheckTablet>
                            <div>
                                <LoginTabletAndMobile />
                            </div>
                        </CheckTablet>
                    </>
                )}
            </div>
        </div>
    )
}
// 6 giá trí falsy
// false null undifined 0 NaN '' (emptry string)
// các giá trị còn lại là truthy
