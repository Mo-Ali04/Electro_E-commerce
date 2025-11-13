import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'

const Header = () => {
  return (
    <header>
      {/* TOP HEADER */}
      <div id="top-header">
        <Container>
          <ul className="header-links pull-left">
            <li><a href="#"><i className="fa fa-phone"></i> +021-95-51-84</a></li>
            <li><a href="#"><i className="fa fa-envelope-o"></i> email@email.com</a></li>
            <li><a href="#"><i className="fa fa-map-marker"></i> 1734 Stonecoal Road</a></li>
          </ul>
          <ul className="header-links pull-right">
            <li><a href="#"><i className="fa fa-user-o"></i> My Account</a></li>
          </ul>
        </Container>
      </div>
      {/* /TOP HEADER */}

      {/* MAIN HEADER */}
      <div id="header">
        <Container>
          <Row>
            {/* LOGO */}
            <Col md={3}>
              <div className="header-logo">
                <a href="#" className="logo">
                  <img src="/src/assets/logo.png" alt="Electro" />
                </a>
              </div>
            </Col>
            {/* /LOGO */}

            {/* SEARCH BAR */}
            <Col md={6}>
              <div className="header-search">
                <form>
                  <select className="input-select">
                    <option value="0">All Categories</option>
                    <option value="1">Category 01</option>
                    <option value="1">Category 02</option>
                  </select>
                  <input className="input" placeholder="Search here" />
                  <button className="search-btn" type="button">Search</button>
                </form>
              </div>
            </Col>
            {/* /SEARCH BAR */}

            {/* ACCOUNT */}
            <Col md={3} className="clearfix">
              <div className="header-ctn">
                {/* Wishlist */}
                <div className="dropdown">
                  <a href="#" className="dropdown-toggle" data-toggle="dropdown" aria-expanded="true">
                    <i className="fa fa-heart-o"></i>
                    <span>Your Wishlist</span>
                    <div className="qty">2</div>
                  </a>
                  <div className="cart-dropdown">
                    <div className="wish-list">
                      <div className="product-widget">
                        <div className="product-img">
                          <img src="/src/assets/product01.png" alt="" />
                        </div>
                        <div className="product-body">
                          <h3 className="product-name"><a href="#">product name goes here</a></h3>
                        </div>
                      </div>
                      <div className="product-widget">
                        <div className="product-img">
                          <img src="/src/assets/product02.png" alt="" />
                        </div>
                        <div className="product-body">
                          <h3 className="product-name"><a href="#">product name goes here</a></h3>
                        </div>
                      </div>
                    </div>
                    <div className="wish-summary">
                      <small>2 Item(s) selected</small>
                    </div>
                  </div>
                </div>
                {/* /Wishlist */}

                {/* Cart */}
                <div className="dropdown">
                  <a href="#" className="dropdown-toggle" data-toggle="dropdown" aria-expanded="true">
                    <i className="fa fa-shopping-cart"></i>
                    <span>Your Cart</span>
                    <div className="qty"><span className="item-number">0</span></div>
                  </a>
                  <div className="cart-dropdown">
                    <div className="cart-list">
                      {/* Products to be added here */}
                    </div>
                    <div className="cart-summary">
                      <small> <span className="item-number">0</span> Item(s) selected</small>
                      <h5>SUBTOTAL: $<span className="cart-total">00.00</span></h5>
                    </div>
                    <div className="cart-btns">
                      <a href="#">View Cart</a>
                      <a href="#">Checkout <i className="fa fa-arrow-circle-right"></i></a>
                    </div>
                  </div>
                </div>
                {/* /Cart */}

                {/* Menu Toggle */}
                <div className="menu-toggle">
                  <a href="#">
                    <i className="fa fa-bars"></i>
                    <span>Menu</span>
                  </a>
                </div>
                {/* /Menu Toggle */}
              </div>
            </Col>
            {/* /ACCOUNT */}
          </Row>
        </Container>
      </div>
      {/* /MAIN HEADER */}
    </header>
  )
}

export default Header
