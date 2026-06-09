import Product from "./Product";
import React, { useEffect, useState } from "react";
import axios from "axios";



function ProductList() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get("https://dummyjson.com/products")
            .then(response => setProducts(response.data.products))
            .catch(error => console.error("Erreur :", error));

    }, []);
console.log(products)
    return (<>
       <div className="row gap-3 mt-3 justify-content-center">
                {products.map(product=>(
                    <Product theproduct={product}/>
                    ))}

                    </div>
  
    </>)
}

export default ProductList;