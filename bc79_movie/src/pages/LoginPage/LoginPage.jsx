import React, { act, useEffect } from 'react';
import { Button, Checkbox, Form, Input, message } from 'antd';
import { CYBER_TOKEN } from '../../api/config';
import { loginService } from '../../api/userService';
import { useDispatch, useSelector } from 'react-redux';
import { setUserAction } from './redux/userSlice';
import { useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import { hideLoading, showLoading } from '../../components/Loading/redux/loadingSlice';
export default function LoginPage() {
    let navigate = useNavigate();
    let dispatch = useDispatch()
    const { user } = useSelector((state) => state.userSlice)
    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [user])
    let handleLogin = (user) => {

        console.log('✌️user --->', user);
        loginService(user)
            // gọi api thành công
            .then((result) => {
                console.log('✌️result --->', result);
                // dispatch(hideLoading())
                const user = result.data.content;
                // tạo action
                const action = setUserAction(user);
                // đưa action vào reducer ở userSlice
                dispatch(action);
                // đưa user về home page sau khi login thành công
                navigate("/");
                toast.success("Đăng nhập thành công")   
                // dùng localStorage để lưu data, tránh mất data khi load trang
                const userJson = JSON.stringify(user);
                localStorage.setItem("USER", userJson);
            })
            .catch((err) => {
                message.error("Đăng nhập thất bại")
                console.log('✌️err --->', err);

            });
    }
    const onFinish = (values) => {
        dispatch(showLoading());
        handleLogin(values);
    };
    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };
    return (
        <Form
            name="basic"
            labelCol={{
                span: 8,

            }}
            wrapperCol={{
                span: 16,
            }}
            style={{
                maxWidth: 600,
            }}
            initialValues={{
                "taiKhoan": "vu123",
                "matKhau": "123456",
            }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
        >
            <Form.Item
                label="Username"
                name="taiKhoan"
                rules={[
                    {
                        required: true,
                        message: 'Tài khoản không được bỏ trống!',
                    },
                ]}
            >
                <Input />
            </Form.Item>

            <Form.Item
                label="Password"
                name="matKhau"
                rules={[
                    {
                        required: true,
                        message: 'Mật khẩu không được bỏ trống!',
                    },
                ]}
            >
                <Input.Password />
            </Form.Item>
            <Form.Item label={null}>
                <Button type="primary" htmlType="submit">
                    Submit
                </Button>
            </Form.Item>
        </Form>
    )
}
