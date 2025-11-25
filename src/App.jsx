import DetailsComp from "./components/DetailsComp.jsx";
import ListItemComp from "./components/ListItemComp.jsx";
import ProductContextProvider from "./components/ProductContextProvider.jsx";
import Total from "./components/Total.jsx";
function App() {
  return (
    <>
    <ProductContextProvider>
    <DetailsComp/>
    <ListItemComp/>
    <Total/>
    </ProductContextProvider>

    </>
  );
}

export default App;
