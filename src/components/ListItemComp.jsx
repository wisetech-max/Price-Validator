import styles from "./List.module.css";
import { useContext } from "react";
import { productContext } from "./ProductContextProvider"

export default function ListItemComp() {
     const { listItems } = useContext(productContext);

  return (
    <>
      {listItems.map((listItem, index) => {
        return (
          <div key={index} className={styles.list}>
            <h2>{listItem.item}</h2>
            <h2>{listItem.price}</h2>
          </div>
        );
      })}
    </>
  );
}
