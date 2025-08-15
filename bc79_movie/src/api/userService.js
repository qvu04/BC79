import axios from 'axios';
import { CYBER_TOKEN, https } from './config';
export const loginService = (user) => {
    return https.post("/api/QuanLyNguoiDung/DangNhap", user);
};

export const getUserInfoService = () => {
    return https.post("/api/QuanLyNguoiDung/ThongTinTaiKhoan");
}
export const updateUserInfoService =
    ({
        taiKhoan,
        matKhau,
        email,
        hoTen,
        soDT,
        maNhom,
        maLoaiNguoiDung,    
    }) => {
        return https.put("/api/QuanLyNguoiDung/CapNhatThongTinNguoiDung", {
            taiKhoan,
            matKhau,
            email,
            hoTen,
            soDT,
            maNhom,
            maLoaiNguoiDung,
        });

    }