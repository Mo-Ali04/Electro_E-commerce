import React from 'react'
import { Container } from 'react-bootstrap'

const Navigation = () => {
  return (
    <nav id="navigation">
      <Container>
        <div id="responsive-nav">
          <ul className="main-nav nav navbar-nav">
            <li className="active"><a href="#">Home</a></li>
            <li><a href="#hot-deal">Hot Deals</a></li>
            <li><a href="#categories">Categories</a></li>
            <li><a href="#">Laptops</a></li>
            <li><a href="#">Smartphones</a></li>
            <li><a href="#">Cameras</a></li>
            <li><a href="#">Accessories</a></li>
          </ul>
        </div>
      </Container>
    </nav>
  )
}

export default Navigation
