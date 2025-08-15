import React, { useEffect } from 'react'
import ListMovie from './ListMovie'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router';
import CheckUser from '../../HOC/CheckUser';
import { CheckMobilePhone, CheckTablet } from '../../HOC/ResponsiveCustom';

export default function HomePage() {
    // const { user } = useSelector((state) => state.userSlice);
    // const navigate = useNavigate();
    // useEffect(() => {
    //     if (!user) { 
    //         navigate("/login");
    //     }
    // }, [user])
    return (
        <div>
            <ListMovie />
            {/* <CheckMobilePhone>
                <div className='bg-yellow-500 h-20 '></div>
            </CheckMobilePhone>
            <CheckTablet>
                <div className='bg-red-300 h-20 '></div>
            </CheckTablet> */}
        </div>
    )
}
