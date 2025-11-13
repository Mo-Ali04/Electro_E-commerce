import React from 'react'

const ProductCard = ({ product }) => {
  const renderStars = (rating) => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <i 
          key={i} 
          className={i <= rating ? "fa fa-star" : "fa fa-star-o"}
        ></i>
      )
    }
    return stars
  }

  return (
    <div className="product">
      <div className="product-img">
        <img src={product.image} alt={product.name} />
        {product.labels && product.labels.length > 0 && (
          <div className="product-label">
            {product.labels.includes('sale') && (
              <span className="sale">{product.salePercent}</span>
            )}
            {product.labels.includes('new') && (
              <span className="new">NEW</span>
            )}
          </div>
        )}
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
        <div className="product-rating">
          {renderStars(product.rating)}
        </div>
        <div className="product-btns">
          <button className="add-to-wishlist">
            <i className="fa fa-heart-o"></i>
            <span className="tooltipp">add to wishlist</span>
          </button>
          <button className="add-to-compare">
            <i className="fa fa-exchange"></i>
            <span className="tooltipp">add to compare</span>
          </button>
          <button className="quick-view">
            <i className="fa fa-eye"></i>
            <span className="tooltipp">quick view</span>
          </button>
        </div>
      </div>
      <div className="add-to-cart">
        <button className="add-to-cart-btn">
          <i className="fa fa-shopping-cart"></i> add to cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard
