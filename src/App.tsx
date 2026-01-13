 import { useEffect, useState, type JSX } from "react"
import "./App.css"

type Product = {
  name: string
  price: number
}

const PRODUCT: Product = {
  name: "Wireless Headphones",
  price: 99,
}

const RESERVE_TIME = 120
const MAX_RESERVE = 1

export default function App():JSX.Element {
  const [totalStock, setTotalStock] = useState<number>(5)
  const [cart, setCart] = useState<Product[]>([])
  const [timer, setTimer] = useState<number | null>(null)

  const reserved: number = cart.length
  const available: number = totalStock - reserved
  const cartActive: boolean = cart.length > 0

  
  const reserve = (): void => {
    if (available <= 0 || reserved >= MAX_RESERVE) return

    setCart([{ ...PRODUCT }])
    setTimer(RESERVE_TIME)
  }

   
  const cancelReservation = (): void => {
    setCart([])
    setTimer(null)
  }

  
  const checkout = (): void => {
    setTotalStock(s => s - reserved)
    setCart([])
    setTimer(null)
  }

  // Countdown timer
  useEffect(() => {
    if (timer === null) return

    const interval = setInterval(() => {
      setTimer(t => {
        if (t === null || t <= 1) {
          clearInterval(interval)
          setCart([])
          return null
        }
        return t - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [timer])

  return (
    <div className="page">
      <div className="outer-card-wrapper">
        <div className="header-pills">
          <h3 className="h2">Flash Deal Product Reservation</h3>
          <p>
            Interactive demonstration with working timer and stock management
          </p>
        </div>

        <div className="main-card-wrapper">
          <div className="page-layout">
            
 
            <div className="card-wrapper">
              <div className="card">
                <div className="pill-row">
                  <span className="pill">Product Page</span>
                </div>

                <div className="image-box">
                  <div className="headphone-icon">🎧</div>
                </div>

                <h2 className="product-title">{PRODUCT.name}</h2>
                <p className="price">${PRODUCT.price}</p>

                <div className="stock-box">
                  <div>
                    <span>Total stock:</span>
                    <strong>{totalStock}</strong>
                  </div>
                  <div>
                    <span>Reserved:</span>
                    <strong className="danger">{reserved}</strong>
                  </div>
                  <div>
                    <span>Available:</span>
                    <strong className="success">{available}</strong>
                  </div>
                </div>

                <button
                  className="reserve-btn"
                  onClick={reserve}
                  disabled={available <= 0 || reserved >= MAX_RESERVE}
                >
                  Reserve Now
                </button>
              </div>

              <div className="how-it-works">
                <h4>How it works:</h4>
                <p>
                  Click "Reserve Now" to add this item to your cart.
                  You'll have 2 minutes to complete checkout.
                </p>
              </div>
            </div>

           
            {cartActive && (
              <div className="card-wrapper">
                <div className="card cart-panel">
                  <div className="pill-row">
                    <span className="pill success">🛒 Cart Active</span>
                  </div>

                  <h3>Your Cart</h3>

                  <div className="cart-item">
                    <div>
                      <strong>{PRODUCT.name}</strong>
                      <p>Quantity: 1</p>
                    </div>
                    <strong className="price">${PRODUCT.price}</strong>
                  </div>

                  <div className="alert">
                    ⏱ Time left:&nbsp;
                    <strong>
                      {Math.floor((timer ?? 0) / 60)}:
                      {((timer ?? 0) % 60).toString().padStart(2, "0")}
                    </strong>
                  </div>

                  <button
                    className="reserve-btn"
                    style={{
                      background: "#fff",
                      color: "#dc2626",
                      border: "1px solid #fecaca",
                    }}
                    onClick={cancelReservation}
                  >
                    ✕ Cancel Reservation
                  </button>

                  <button
                    className="reserve-btn"
                    style={{ marginTop: "10px", background: "#16a34a" }}
                    onClick={checkout}
                  >
                    Complete Checkout
                  </button>

                  <div className="how-it-works" style={{ marginTop: "16px" }}>
                    Timer Active: Complete checkout before timer expires or item
                    will be returned to stock.
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}
