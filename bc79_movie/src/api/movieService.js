import axios from "axios"
import { CYBER_TOKEN, https } from './config';

export const getListMovieService = () => {
    return https.get("/api/QuanLyPhim/LayDanhSachPhim?maNhom=GP01");
};

export const getDetailMovieService = (id) => {
    const url = `https://movienew.cybersoft.edu.vn/api/QuanLyPhim/LayThongTinPhim?MaPhim=${id}`
    return https.get(url);
};