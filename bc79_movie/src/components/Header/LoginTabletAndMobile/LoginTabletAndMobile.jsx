import React, { useState } from 'react';
import { Button, Drawer } from 'antd';
import { Link } from 'react-router';
const LoginTabletAndMobile = () => {
    const [open, setOpen] = useState(false);
    const showDrawer = () => {
        setOpen(true);
    };
    const onClose = () => {
        setOpen(false);
    };
    return (
        <>
            <Button type="primary" onClick={showDrawer}>
                Open
            </Button>
            <Drawer title="Basic Drawer" onClose={onClose} open={open}>
                <div>
                    <Link className="text-xl font-black text-black animate-bounce inline-block" to="/login">Đăng nhập</Link>
                </div>
                <div>
                    <Link className="text-xl font-black text-black animate-bounce inline-block" to="/login">Đăng ký</Link>
                </div>
            </Drawer>
        </>
    );
};
export default LoginTabletAndMobile;