// import FruitsCounter from './components/FruitsCounter'

// import './App.css'

// const App = () => <FruitsCounter />

// export default App

import React, {Component} from 'react'
import {BrowserRouter, Route, Switch, Link} from 'react-router-dom'
import './App.css'

/* ---------------- API STATUS CONSTANTS ---------------- */

const apiStatusConstants = {
  INITIAL: 'INITIAL',
  IN_PROGRESS: 'IN_PROGRESS',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}

/* ---------------- Header ---------------- */

const Header = ({cartCount}) => (
  <div className="header">
    <div className="logo">🛒 React Store</div>
    <div className="nav-links">
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
      <Link to="/cart" className="cart-badge">
        Cart <span>{cartCount}</span>
      </Link>
    </div>
  </div>
)

/* ---------------- Product Card ---------------- */

const ProductCard = ({product, addToCart}) => (
  <div className="card product-card">
    <img src={product.images[0]} alt={product.title} />
    <h3>{product.title}</h3>
    <p className="price">₹{product.price}</p>
    <button type="button" onClick={() => addToCart(product)}>
      Add to Cart
    </button>
  </div>
)

/* ---------------- Main App ---------------- */

class App extends Component {
  state = {
    products: [],
    apiStatus: apiStatusConstants.INITIAL,
    cart: [],
  }

  componentDidMount() {
    this.fetchProducts()
  }

  /* ---------------- Fetch Products ---------------- */

  fetchProducts = async () => {
    this.setState({apiStatus: apiStatusConstants.IN_PROGRESS})

    try {
      const response = await fetch('https://api.escuelajs.co/api/v1/products')

      if (!response.ok) {
        throw new Error('Something went wrong')
      }

      const data = await response.json()

      this.setState({
        products: data.slice(0, 12),
        apiStatus: apiStatusConstants.SUCCESS,
      })
    } catch (error) {
      this.setState({
        apiStatus: apiStatusConstants.FAILURE,
      })
    }
  }

  /* ---------------- Cart Logic ---------------- */

  addToCart = product => {
    this.setState(prevState => {
      const existingItem = prevState.cart.find(item => item.id === product.id)

      if (existingItem) {
        return {
          cart: prevState.cart.map(item =>
            item.id === product.id
              ? {...item, quantity: item.quantity + 1}
              : item,
          ),
        }
      }

      return {
        cart: [...prevState.cart, {...product, quantity: 1}],
      }
    })
  }

  removeFromCart = id => {
    this.setState(prevState => {
      const existingItem = prevState.cart.find(item => item.id === id)

      if (existingItem.quantity > 1) {
        return {
          cart: prevState.cart.map(item =>
            item.id === id ? {...item, quantity: item.quantity - 1} : item,
          ),
        }
      }

      return {
        cart: prevState.cart.filter(item => item.id !== id),
      }
    })
  }

  /* ---------------- Render Products Based on API Status ---------------- */

  renderLoadingView = () => (
    <div className="loader-container">
      <div className="loader" />
    </div>
  )

  renderFailureView = () => (
    <div className="error-view">
      <p>Failed to load products.</p>
      <button type="button" onClick={this.fetchProducts}>
        Retry
      </button>
    </div>
  )

  renderSuccessView = () => {
    const {products} = this.state

    return (
      <div className="grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={this.addToCart}
          />
        ))}
      </div>
    )
  }

  renderProducts = () => {
    const {apiStatus} = this.state

    let content

    switch (apiStatus) {
      case apiStatusConstants.IN_PROGRESS:
        content = this.renderLoadingView()
        break
      case apiStatusConstants.SUCCESS:
        content = this.renderSuccessView()
        break
      case apiStatusConstants.FAILURE:
        content = this.renderFailureView()
        break
      default:
        content = null
    }

    return (
      <div className="page">
        <h2>Products</h2>
        {content}
      </div>
    )
  }

  renderCart = () => {
    const {cart} = this.state

    if (cart.length === 0) {
      return (
        <div className="page center">
          <h2>Your Cart is Empty</h2>
        </div>
      )
    }

    const total = cart.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    )

    return (
      <div className="page">
        <h2>Cart</h2>

        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.images[0]} alt={item.title} />
            <div className="cart-info">
              <h4>{item.title}</h4>
              <p>₹{item.price}</p>
              <p>Qty: {item.quantity}</p>
              <button
                type="button"
                onClick={() => this.removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <h3 className="total">Total: ₹{total}</h3>
      </div>
    )
  }

  renderHome = () => (
    <div className="page center">
      <h1>Welcome to React Store</h1>
      <p>Professional API Status Architecture 🚀</p>
    </div>
  )

  render() {
    const {cart} = this.state
    return (
      <BrowserRouter>
        <Header cartCount={cart.length} />

        <Switch>
          <Route exact path="/" render={this.renderHome} />
          <Route exact path="/products" render={this.renderProducts} />
          <Route exact path="/cart" render={this.renderCart} />
        </Switch>
      </BrowserRouter>
    )
  }
}

export default App
