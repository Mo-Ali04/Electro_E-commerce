import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import ProductCard from './ProductCard'
import ProductWidget from './ProductWidget'

const TopSelling = () => {
  const products = [
    {
      id: 1,
      image: '/src/assets/product06.png',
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
      image: '/src/assets/product07.png',
      category: 'Category',
      name: 'product name goes here',
      price: '980.00',
      oldPrice: '990.00',
      rating: 4,
      labels: ['new']
    },
    {
      id: 3,
      image: '/src/assets/product08.png',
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
      image: '/src/assets/product09.png',
      category: 'Category',
      name: 'product name goes here',
      price: '980.00',
      oldPrice: '990.00',
      rating: 5,
      labels: []
    },
    {
      id: 5,
      image: '/src/assets/product01.png',
      category: 'Category',
      name: 'product name goes here',
      price: '980.00',
      oldPrice: '990.00',
      rating: 5,
      labels: []
    }
  ]

  const widgetProducts = [
    { id: 1, image: '/src/assets/product07.png', category: 'Category', name: 'product name goes here', price: '980.00', oldPrice: '990.00' },
    { id: 2, image: '/src/assets/product08.png', category: 'Category', name: 'product name goes here', price: '980.00', oldPrice: '990.00' },
    { id: 3, image: '/src/assets/product09.png', category: 'Category', name: 'product name goes here', price: '980.00', oldPrice: '990.00' }
  ]

  return (
    <div id="categories" className="section">
      <Container>
        <Row>
          {/* section title */}
          <Col md={12}>
            <div className="section-title">
              <h3 className="title">Top selling</h3>
              <div className="section-nav">
                <ul className="section-tab-nav tab-nav">
                  <li className="active"><a data-toggle="tab" href="#tab2">Laptops</a></li>
                  <li><a data-toggle="tab" href="#tab2">Smartphones</a></li>
                  <li><a data-toggle="tab" href="#tab2">Cameras</a></li>
                  <li><a data-toggle="tab" href="#tab2">Accessories</a></li>
                </ul>
              </div>
            </div>
          </Col>
          {/* /section title */}

          {/* Products tab & slick */}
          <Col md={12}>
            <Row>
              <div className="products-tabs">
                <div id="tab2" className="tab-pane fade in active">
                  <div className="products-slick" data-nav="#slick-nav-2">
                    <Row>
                      {products.map(product => (
                        <Col key={product.id} md={3} sm={6} xs={12}>
                          <ProductCard product={product} />
                        </Col>
                      ))}
                    </Row>
                  </div>
                  <div id="slick-nav-2" className="products-slick-nav"></div>
                </div>
              </div>
            </Row>
          </Col>
          {/* Products tab & slick */}
        </Row>

        {/* Widget Products Section */}
        <Row style={{ marginTop: '60px' }}>
          <Col md={4} xs={6}>
            <div className="section-title">
              <h4 className="title">Top selling</h4>
              <div className="section-nav">
                <div id="slick-nav-3" className="products-slick-nav"></div>
              </div>
            </div>
            <div className="products-widget-slick" data-nav="#slick-nav-3">
              <div>
                {widgetProducts.map(product => (
                  <ProductWidget key={product.id} product={product} />
                ))}
              </div>
            </div>
          </Col>

          <Col md={4} xs={6}>
            <div className="section-title">
              <h4 className="title">Top selling</h4>
              <div className="section-nav">
                <div id="slick-nav-4" className="products-slick-nav"></div>
              </div>
            </div>
            <div className="products-widget-slick" data-nav="#slick-nav-4">
              <div>
                {widgetProducts.map(product => (
                  <ProductWidget key={`second-${product.id}`} product={product} />
                ))}
              </div>
            </div>
          </Col>

          <div className="clearfix visible-sm visible-xs"></div>

          <Col md={4} xs={6}>
            <div className="section-title">
              <h4 className="title">Top selling</h4>
              <div className="section-nav">
                <div id="slick-nav-5" className="products-slick-nav"></div>
              </div>
            </div>
            <div className="products-widget-slick" data-nav="#slick-nav-5">
              <div>
                {widgetProducts.map(product => (
                  <ProductWidget key={`third-${product.id}`} product={product} />
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default TopSelling
