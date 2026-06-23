import { ProductItem } from './ProductItem'

import './ProductList.css'

export const ProductList = ({ products }) => {
    return (
        <ul className="products">
            {products.map(product => (
                <ProductItem key={product.id} product={product} />
            ))}
        </ul>
    )
}