import React from 'react'
import { I_Shoe } from '@/app/types/shoe';
import Link from 'next/link';
import { getShoeDetailById } from '@/app/service/shoeApi';

const DetailShoePage = async ({ params }: any) => {
    const { id } = await params;
    console.log('✌️id --->', id);
    const shoeDetail: I_Shoe = await getShoeDetailById(id);
    console.log('✌️shoeDetail --->', shoeDetail);
    return (
        <div key={shoeDetail?.id}>
            <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
                <a href="#">
                    <img className="rounded-t-lg" src={shoeDetail?.image} alt="" />
                </a>

                <div className="p-5">
                    <a href="#">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{shoeDetail?.name}</h5>
                    </a>

                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">{shoeDetail?.price}</p>


                </div>
            </div>
        </div>
    )
}

export default DetailShoePage;