import { I_Shoe } from "../types/shoe";
export const getShoeDetailById = async (id: number) => {
    try {
        const response = await fetch(`https://apistore.cybersoft.edu.vn/api/Product/getid?id=${id}`
        );
        const data = await response.json();
        const dataDetailShoe = data.content;
        return dataDetailShoe;

    } catch (error) {
        console.log('✌️error --->', error);

    }

}


export const getListShoeApi = async () => {
    try {
        const responsive = await fetch("https://apistore.cybersoft.edu.vn/api/Product");
        const data = await responsive.json();
        const dataListShoe = data.content;
        return dataListShoe;
    } catch (error) {
        console.log('✌️error --->', error);
    }
}