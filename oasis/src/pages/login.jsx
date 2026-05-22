import "../styles/login.css";

function Login() {
  return (

    <div className="login-container">

      {/* LEFT SECTION */}

      <div className="left-section">

        <div className="navbar">

          <h1 className="logo">
            Oasis
          </h1>

          <div className="nav-links">

            <p>Home</p>
            <p>Shop</p>
            <p>Categories</p>

          </div>

        </div>

        <div className="hero-content">

          <p className="small-heading">
            F U R N I T U R E
          </p>

          <h1>
            Discover the Art of
            <br />
            Contemporary Living
          </h1>

          <p className="description">
            Experience the elegance and functionality of cutting-edge furniture.
          </p>

          <img
            src="assets/sofa.png"
            alt=""
            className="sofa-image"
          />

        </div>

      </div>

      {/* RIGHT SECTION */}

      <div className="right-section">

        <div className="close-btn">
          ✕
        </div>

        <div className="login-card">

          <h1>
            Login
          </h1>

          <img
            src=""
            alt=""
            className="plant-image"
          />

          <p className="welcome-text">
            Welcome back
          </p>

          <input
            type="email"
            placeholder="hello@example"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <p className="forgot-password">
            Forgot password?
          </p>

          <button className="login-btn">
            Login
          </button>

          <div className="divider">

            <span></span>

            <p>
              OR
            </p>

            <span></span>

          </div>

          <button className="social-btn">
            Continue with Google
          </button>

          <button className="social-btn">
            Continue with Apple
          </button>

          <p className="create-account">
            First time here?
            <span>
              Create an account
            </span>
          </p>

        </div>

      </div>

    </div>

  );
}

export default Login;