// Write your code here
import {Component} from 'react'

import './index.css'

class Counter extends Component {
  state = {count: 0, count1: 0}

  onIncrement = () => {
    this.setState(prevState => ({count: prevState.count + 1}))
  }

  onDecrement = () => {
    this.setState(prevState => ({count1: prevState.count1 + 1}))
  }

  render() {
    const {count} = this.state
    const {count1} = this.state

    return (
      <div className="container">
        <div className="fruit-container">
          <h1 className="count">
            Bob ate <span>{count}</span> mangoes <span>{count1}</span> bananas
          </h1>
          <div className="fruits-two">
            <div className="mango-fruit">
              <img
                src="https://assets.ccbp.in/frontend/react-js/mango-img.png"
                alt="mango"
                className="img-sizes"
              />
              <button
                className="button"
                type="button"
                onClick={this.onIncrement}
              >
                Eat Mango
              </button>
            </div>
            <div className="mango-fruit">
              <img
                src="https://assets.ccbp.in/frontend/react-js/banana-img.png"
                alt="banana"
                className="img-sizes"
              />
              <button
                className="button"
                type="button"
                onClick={this.onDecrement}
              >
                Eat Banana
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Counter
