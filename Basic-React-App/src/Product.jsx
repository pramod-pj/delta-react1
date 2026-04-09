import "./Product.css";
function Product({title, price, Description}){
    
    return (
        <div className="Product">
        <h3>{title}</h3>
        <h4>price:{price}</h4>
         <h5>Description:{ Description }</h5>
          </div>
    );
}
export default Product;
