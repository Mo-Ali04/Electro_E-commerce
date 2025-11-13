import React, { useState, useEffect } from 'react'
import { Container, Row, Col } from 'react-bootstrap'

const HotDeal = () => {
  const [countdown, setCountdown] = useState({
    days: 2,
    hours: 10,
    minutes: 34,
    seconds: 59
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let { days, hours, minutes, seconds } = prev
        
        if (seconds > 0) {
          seconds--
        } else {
          seconds = 59
          if (minutes > 0) {
            minutes--
          } else {
            minutes = 59
            if (hours > 0) {
              hours--
            } else {
              hours = 23
              if (days > 0) {
                days--
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div id="hot-deal" className="section">
      <Container>
        <Row>
          <Col md={12}>
            <div className="hot-deal">
              <ul className="hot-deal-countdown">
                <li>
                  <div>
                    <h3>{countdown.days.toString().padStart(2, '0')}</h3>
                    <span>Days</span>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>{countdown.hours.toString().padStart(2, '0')}</h3>
                    <span>Hours</span>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>{countdown.minutes.toString().padStart(2, '0')}</h3>
                    <span>Mins</span>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>{countdown.seconds.toString().padStart(2, '0')}</h3>
                    <span>Secs</span>
                  </div>
                </li>
              </ul>
              <h2 className="text-uppercase">hot deal this week</h2>
              <p>New Collection Up to 50% OFF</p>
              <a className="primary-btn cta-btn" href="#">Shop now</a>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default HotDeal
