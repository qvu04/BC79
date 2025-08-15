"use client";
import React, { useEffect, useState } from 'react'


interface I_Shoe {
    id: number,
    image: string,
    name: string,
    price: string,
}


export default function page() {
    const [listShoe, setListShoe] = useState<I_Shoe[]>()
    const getListShoeApi = async () => {
        try {
            const responsive = await fetch("https://apistore.cybersoft.edu.vn/api/Product");

            const data = await responsive.json();
            const dataListShoe = data.content;
            setListShoe(dataListShoe);
            console.log('✌️data --->', data);
        } catch (error) {
            console.log('✌️error --->', error);
        }
    }
    useEffect(() => {
        getListShoeApi();
    }, []);
    return (
        <div>hello about 79</div>
    )
}
