import React from 'react'

const ProductWidget = ({ product }) => {
  return (
    <div className="product-widget">
      <div className="product-img">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-body">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">
          <a href="#">{product.name}</a>
        </h3>
        <h4 className="product-price">
          $<span className="original-price">{product.price}</span>
          {product.oldPrice && (
            <del className="product-old-price">${product.oldPrice}</del>
          )}
        </h4>
      </div>
    </div>
  )
}

export default ProductWidget
