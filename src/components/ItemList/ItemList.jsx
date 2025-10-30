import Item from "../Item/Item";
import "./itemlist.css";

const ItemList = ({ products }) => {
  return (

    <ul className="itemlist"> 
      {
        products.map( (product) => (
          <Item product={product} key={product.id} />
        ))
      }
    </ul>
  )
}

export default ItemList