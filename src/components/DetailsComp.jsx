import { useContext, useState } from "react";
import styles from "./Details.module.css";
import { productContext } from "./ProductContextProvider";


export default function DetailsComp() {

    const { item, setItem, 
    price, setPrice, addProductitem } = useContext(productContext);


//   const handleSubmit = (e) => {
//     e.preventDefault();
//   };

  return (
    <>
      
        <h2 className={styles.title}>Price Validator</h2>
        <div className={styles.container}>
          <input
            onChange={(e) => setItem(e.target.value)}
            className={styles.input}
            type="text"
            value={item}
            placeholder="Enter item..."
          />
          <input
            onChange={(e) => setPrice(e.target.value)}
            className={styles.input}
            type="number"
            value={price}
            placeholder="Enter price..."
          />
          <button onClick={addProductitem} className={styles.btn}>
            Enter
          </button>
        </div>
    </>
  );
}
