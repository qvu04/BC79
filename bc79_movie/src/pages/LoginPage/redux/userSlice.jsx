import { createSlice } from '@reduxjs/toolkit'

const userJson = localStorage.getItem("USER")

const initialState = {
    user: JSON.parse(userJson),
}

const userSlice = createSlice({
    name: "userSlice",
    initialState,
    reducers: {
        setUserAction: (state, { payload }) => {
            console.log('✌️payload --->', payload);
            state.user = payload;
        }
    }
});

export const { setUserAction } = userSlice.actions

export default userSlice.reducer