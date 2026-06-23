import './ProductItem.css'

export const ProductItem = ({ product }) => {
    return (
        <li key={product.id} className="product">
            <img src={product.imageUrl} alt={product.title} className="product__image" />
            <div className="product__row">
                {product.discount && (
                    <span className="product__discount">{(product.price - product.price * product.discount).toLocaleString()} ₽</span>
                )}
                <span className="product__price">{product.price.toLocaleString()} ₽</span>
            </div>
            <h2 className="product__title">{product.title}</h2>
        </li>
    )
}