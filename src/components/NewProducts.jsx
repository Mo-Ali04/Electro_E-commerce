import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import ProductCard from './ProductCard'

const NewProducts = () => {
  const products = [
    {
      id: 1,
      image: '/src/assets/product-item1.jpg',
      category: 'Category',
      name: 'product name goes here',
      price: '980.00',
      oldPrice: '990.00',
      rating: 5,
      labels: ['sale', 'new'],
      salePercent: '-30%'
    },
    {
      id: 2,
      image: '/src/assets/product-item2.jpg',
      category: 'Category',
      name: 'product name goes here',
      price: '980.00',
      oldPrice: '990.00',
      rating: 4,
      labels: ['new']
    },
    {
      id: 3,
      image: '/src/assets/product-item3.jpg',
      category: 'Category',
      name: 'product name goes here',
      price: '980.00',
      oldPrice: '990.00',
      rating: 0,
      labels: ['sale'],
      salePercent: '-30%'
    },
    {
      id: 4,
      image: '/src/assets/product-item4.jpg',
      category: 'Category',
      name: 'product name goes here',
      price: '980.00',
      oldPrice: '990.00',
      rating: 5,
      labels: []
    },
    {
      id: 5,
      image: '/src/assets/product-item5.jpg',
      category: 'Category',
      name: 'product name goes here',
      price: '980.00',
      oldPrice: '990.00',
      rating: 5,
      labels: []
    }
  ]

  return (
    <div className="section">
      <Container>
        <Row>
          {/* section title */}
          <Col md={12}>
            <div className="section-title">
              <h3 className="title">New Products</h3>
              <div className="section-nav">
                <ul className="section-tab-nav tab-nav">
                  <li className="active"><a data-toggle="tab" href="#tab1">Laptops</a></li>
                  <li><a data-toggle="tab" href="#tab1">Smartphones</a></li>
                  <li><a data-toggle="tab" href="#tab1">Cameras</a></li>
                  <li><a data-toggle="tab" href="#tab1">Accessories</a></li>
                </ul>
              </div>
            </div>
          </Col>
          {/* /section title */}

          {/* Products tab & slick */}
          <Col md={12}>
            <Row>
              <div className="products-tabs">
                <div id="tab1" className="tab-pane active">
                  <div className="products-slick" data-nav="#slick-nav-1">
                    <Row>
                      {products.map(product => (
                        <Col key={product.id} md={3} sm={6} xs={12}>
                          <ProductCard product={product} />
                        </Col>
                      ))}
                    </Row>
                  </div>
                  <div id="slick-nav-1" className="products-slick-nav"></div>
                </div>
              </div>
            </Row>
          </Col>
          {/* Products tab & slick */}
        </Row>
      </Container>
    </div>
  )
}

export default NewProducts
