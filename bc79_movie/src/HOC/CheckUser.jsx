import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router';

export default function CheckUser({ children }) {
    //HOC --> Hide Owner Component
    const { user } = useSelector((state) => state.userSlice);
    const navigate = useNavigate();
    useEffect(() => {
        if (!user) {
            navigate("/login");
        }
    }, [user])
    return (
        <div>

            {children}

        </div>
    )
}
