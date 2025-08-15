import React, { useState } from 'react'
import { listShoe } from './dataShoe'
import ItemShoe from './ItemShoe'
import DeTailShoe from './DeTailShoe'
import ListShoe from './ListShoe'
import CartShoe from './CartShoe'

export default function ExShoe() {
    //tạo state để lưu item shoe được user click
    // click => set state => render lại layout
    let [detailShoe, setDetailShoe] = useState({})
    // tạo stae lữu trữ giỏ hàng
    let [cart, setCart] = useState([]);
    let handleAddToCart = (shoe) => {
        // tạo ra giỏ hàng mới
        let newCart = [...cart];
        let index = cart.findIndex((item) => {
            return item.id == shoe.id
        })
        //th1: sản phẩm chưa có trong giỏ hàng => thêm mới vào giỏ hàng với sản phẩm là 1
        /**
         * let newShoe = {..shoe, total:1} // tạo ra 1 object mới từ object cũ và thêm 1 key mới là total
         */
        if (index == -1) {
            let newShoe = { ...shoe, total: 1 };
            newCart.push(newShoe);
            //th2: sản phẩm đã có trong giỏ hàng => không thêm => chỉ tăng quantity lên 1
        } else {
            newCart[index].total += 1;
        }
        setCart(newCart);
    }
    let handleDelete = (idShoe) => {
        console.log('✌️idShoe --->', idShoe);
        let newCart = cart.filter((shoe) => {
            return shoe.id !== idShoe;
        });
        setCart(newCart);
    };
    // giỏ hàng 10 sp => xóa 1 sp => giỏ hàng còn 9 sp
    return (
        <div>
            <DeTailShoe detailShoe={detailShoe} />
            <div className="flex">
                <div className="w-1/2">
                    <ListShoe setDetailShoe={setDetailShoe} handleAddToCart={handleAddToCart} />
                </div>
                <CartShoe cart={cart} handleDelete={handleDelete} />
            </div>
        </div>
    )
}
