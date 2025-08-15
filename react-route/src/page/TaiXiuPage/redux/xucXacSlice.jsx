import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    mangXucXac: [1, 1, 3],
    luaChon: null,
    ketQua: null,
}

export const TAI = "tài";
export const XIU = "xỉu";

// xỉu < 11
// tài >= 11
const xucXacSlice = createSlice({
    name: "xucXacSlice",
    initialState,
    reducers: {
        playGameAction: (state, { payload }) => {
            console.log('✌️payload --->', payload);
            let newMangXucXac = [];
            let tongDiem = 0;
            // tạo mảng xúc xắc mới
            for (let i = 0; i < 3; i++) {
                let max = 6;
                let min = 1;
                let random = Math.floor(Math.random() * (max - min + 1) + min);
                newMangXucXac.push(random);
                tongDiem += random;
            }
            let luaChonNguoiChoi = state.luaChon;
            let ketQua = tongDiem >= 11 ? TAI : XIU;
            // trường hợp thắng
            if (luaChonNguoiChoi === ketQua) {
                state.ketQua = <p className='text-success'>Bạn đã thắng</p>
            } else {
                state.ketQua = <p className='text-warning'>Bạn đã thua</p>
            }
            state.mangXucXac = newMangXucXac;

        },
        luaChonAction: (state, { payload }) => {
            // action.payload = "tài" hoặc "xỉu" gửi từ component lên
            state.luaChon = payload;
        },
    }
});

export const { playGameAction, luaChonAction } = xucXacSlice.actions

export default xucXacSlice.reducer