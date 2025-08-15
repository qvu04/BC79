// rxslice
import { createSlice } from '@reduxjs/toolkit'

// initialState => giá trị ban đầu của state trong redux
const initialState = {
    number: 10,
}

const numberSlice = createSlice({
    name: "numberSlice",
    initialState, // key, value bằng nhau nên đã xóa bớt value
    reducers: {
        // định nghĩa action
        upNumberAction: (state, action) => {
            state.number = state.number + action.payload;
            console.log("action", action.payload);
        },

        downNumberAction: (state, action) => {
            state.number = state.number - action.payload;
            console.log("action2", action.payload);
        }
    }
});
// reducer => xử lý data để thay đổi state mới
export const { upNumberAction, downNumberAction } = numberSlice.actions; // dùng để dispatch tại component
// numberSlice.action
// action => đưa data từ component lên redux

export default numberSlice.reducer; // dùng để tạo store