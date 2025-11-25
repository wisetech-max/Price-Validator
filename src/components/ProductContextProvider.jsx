import { createContext, useState } from "react"

export const productContext = createContext();
const ProductContextProvider =({children})=>{
    const [item, setItem] = useState("")
    const [price, setPrice] = useState(0)
    const [listItems, setListItems] = useState([{
        item: "yam",
        price: 30
    }])

    function addProductitem () {
        const template = {
            item,
            price: Number(price)
        }

        setlist((prev)=> [...prev, template])
        setItem("");
        setPrice("");
    }

    return(
        <productContext.Provider value={{
            item, setItem,
            price, setPrice,
            listItems,
            addProductitem,
        }}>
            {children}
        </productContext.Provider>
    )
}

export default ProductContextProvider