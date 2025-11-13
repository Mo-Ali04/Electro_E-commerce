import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'

const Newsletter = () => {
  return (
    <div id="newsletter" className="section">
      <Container>
        <Row>
          <Col md={12}>
            <div className="newsletter">
              <p>Sign Up for the <strong>NEWSLETTER</strong></p>
              <form>
                <input className="input" type="email" placeholder="Enter Your Email" />
                <button className="newsletter-btn" type="button">
                  <i className="fa fa-envelope"></i> Subscribe
                </button>
              </form>
              <ul className="newsletter-follow">
                <li>
                  <a href="#"><i className="fa fa-facebook"></i></a>
                </li>
                <li>
                  <a href="#"><i className="fa fa-twitter"></i></a>
                </li>
                <li>
                  <a href="#"><i className="fa fa-instagram"></i></a>
                </li>
                <li>
                  <a href="#"><i className="fa fa-pinterest"></i></a>
                </li>
              </ul>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Newsletter
