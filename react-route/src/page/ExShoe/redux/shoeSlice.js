import { createSlice } from '@reduxjs/toolkit'
import { listShoe } from '../dataShoe';

const initialState = {
    detailShoe: {},
    cart: [],
    listShoe: listShoe,
}

const shoeSlice = createSlice({
    name: "shoeSlice",
    initialState,
    reducers: {
        deleteCartAction: (state, { payload }) => {
            // action.payload ~ id gửi lên từ component card
            let id = payload;
            let newCart = state.cart.filter((shoe) => shoe.id !== id);
            state.cart = newCart;
        },

        addToCartAction: (state, { payload }) => {

            let shoe = payload;
            console.log('✌️payload --->', payload);
            let newCart = [...state.cart];

            let index = state.cart.findIndex((item) => {
                return item.id == shoe.id;
            });
            console.log("index:", index);
            if (index == -1) {
                let newShoe = { ...shoe, total: 1 };
                newCart.push(newShoe);
            } else {
                newCart[index].total++;
            }
            state.cart = newCart;
        },
        changeDetailAction: (state, { payload }) => {
            // action.payload ~ shoe gửi từ component ItemShoe
            state.detailShoe = payload;

        }
    }
});

export const { deleteCartAction, addToCartAction, changeDetailAction } = shoeSlice.actions

export default shoeSlice.reducer