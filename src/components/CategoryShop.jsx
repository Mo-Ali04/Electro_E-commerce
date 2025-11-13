import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'

const CategoryShop = () => {
  return (
    <div className="section">
      <Container>
        <Row>
          {/* shop */}
          <Col md={4} xs={6}>
            <div className="shop">
              <div className="shop-img">
                <img src="/src/assets/shop01.png" alt="" />
              </div>
              <div className="shop-body">
                <h3>Laptop<br />Collection</h3>
                <a href="#" className="cta-btn">Shop now <i className="fa fa-arrow-circle-right"></i></a>
              </div>
            </div>
          </Col>
          {/* /shop */}

          {/* shop */}
          <Col md={4} xs={6}>
            <div className="shop">
              <div className="shop-img">
                <img src="/src/assets/shop03.png" alt="" />
              </div>
              <div className="shop-body">
                <h3>Accessories<br />Collection</h3>
                <a href="#" className="cta-btn">Shop now <i className="fa fa-arrow-circle-right"></i></a>
              </div>
            </div>
          </Col>
          {/* /shop */}

          {/* shop */}
          <Col md={4} xs={6}>
            <div className="shop">
              <div className="shop-img">
                <img src="/src/assets/shop02.png" alt="" />
              </div>
              <div className="shop-body">
                <h3>Cameras<br />Collection</h3>
                <a href="#" className="cta-btn">Shop now <i className="fa fa-arrow-circle-right"></i></a>
              </div>
            </div>
          </Col>
          {/* /shop */}
        </Row>
      </Container>
    </div>
  )
}

export default CategoryShop
