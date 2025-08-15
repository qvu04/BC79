import React, { useEffect, useState } from 'react'
import { getUserInfoService, updateUserInfoService } from '../../api/userService';
import { Button, Checkbox, Form, Input } from 'antd';

export default function InfoPage() {
    const onFinish = async (values) => {
        try {
            console.log('Thông tin người dùng :', values);
            const { taiKhoan, matKhau, email, hoTen, soDT } = values;

            await updateUserInfoService(
                {
                    taiKhoan,
                    matKhau,
                    email,
                    hoTen,
                    soDT,
                    maNhom: "GP01",
                    maLoaiNguoiDung: "KhachHang",
                }
            )
        } catch (error) {

        }

    };
    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };
    const [form] = Form.useForm();
    // Cú pháp es7
    // bất đồng bộ thì phải có async await
    const fetchInfoUser = async () => {
        try {
            const res = await getUserInfoService();
            const info = res?.data?.content;
            const { taiKhoan, matKhau, email, hoTen, soDT } = info;
            form.setFieldValue("taiKhoan", taiKhoan);
            form.setFieldValue("matKhau", matKhau);
            form.setFieldValue("email", email);
            form.setFieldValue("hoTen", hoTen);
            form.setFieldValue("soDT", soDT);
        } catch (error) {

        }
    }
    useEffect(() => {
        fetchInfoUser();
    }, [])

    return (
        <Form
            form={form}
            name="basic"
            labelCol={{ span: 8 }}
            wrapperCol={{ span: 16 }}
            style={{ maxWidth: 600 }}
            initialValues={{ remember: true }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
        >
            <Form.Item
                label="Tài khoản"
                name="taiKhoan"
                rules={[{ required: true, message: 'Xin hãy nhâp tài khoản!' }]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                label="Mật khẩu"
                name="matKhau"
                rules={[{ required: true, message: 'Xin hãy nhâp mật kháu!' }]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                label="Email"
                name="email"
                rules={[{ required: true, message: 'Xin hãy nhâp email!' }]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                label="Họ tên"
                name="hoTen"
                rules={[{ required: true, message: 'Xin hãy nhâp họ tên!' }]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                label="Số điện thoại"
                name="soDT"
                rules={[{ required: true, message: 'Xin hãy nhâp số điện thoại!' }]}
            >
                <Input />
            </Form.Item>

            <Form.Item label={null}>
                <Button type="primary" htmlType="submit">
                    Cập nhật
                </Button>
            </Form.Item>
        </Form>
    );
}

