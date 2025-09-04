// Frontend/src/App.jsx
import React, { useState } from 'react';
import './App.css';

function App() {
  const [showSignUp, setShowSignUp] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [formType, setFormType] = useState('signup');

  // Form Data
  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  // States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Food Search
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);

  // Handle Sign Up Submit
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(signupData),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          setShowSignUp(false);
          setSignupData({ name: '', email: '', password: '' });
          setSuccess(false);
        }, 2000);
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Network error. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  // Handle Login Submit
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          setShowLogin(false);
          setLoginData({ email: '', password: '' });
          setSuccess(false);
        }, 2000);
      } else {
        setError(data.message || 'Invalid email or password');
      }
    } catch (err) {
      setError('Network error. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  // Handle Food Search
  const handleSearchChange = async (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.length < 2) {
      setSearchResults([]);
      return;
    }

    setSearchLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/food/search?q=${encodeURIComponent(value)}`);
      const data = await res.json();
      setSearchResults(data.results || []);
    } catch (err) {
      console.error('Search error:', err);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  // Handle Add Food (Placeholder)
  const handleAddFood = (food) => {
    alert(`Added: ${food.name} (${food.calories} kcal) to your log!`);
    // We'll connect real saving in the next step
  };

  return (
    <>
      <header className="header">
        <h1>NutriTrack</h1>
      </header>

      <main className="hero">
        <div className="hero-content">
          <h2 className="animate-fade-in">Eat Well. Live Better.</h2>
          <p className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
            Track your meals, understand your nutrition, and build healthier habits — one bite at a time.
          </p>
          <div
            className="buttons animate-fade-in"
            style={{ animationDelay: '0.6s' }}
          >
            <button
              className="btn btn-primary"
              onClick={() => setShowSignUp(true)}
            >
              Get Started
            </button>
            <button
              className="btn btn-outline"
              onClick={() => setShowLogin(true)}
            >
              Log In
            </button>
          </div>

          {/* Food Search Section */}
          <div className="search-section animate-fade-in" style={{ animationDelay: '0.9s' }}>
            <h3>What did you eat today?</h3>
            <div className="search-box">
              <input
                type="text"
                placeholder="Search food (e.g., banana, rice, milk)"
                value={searchQuery}
                onChange={handleSearchChange}
                className="search-input"
              />
              {searchLoading && (
                <div className="search-spinner">
                  <div className="spinner"></div>
                </div>
              )}
            </div>

            {searchResults.length > 0 && (
              <div className="search-results">
                {searchResults.map((food) => (
                  <div key={food.id} className="food-item">
                    <div className="food-image">
                      {food.image ? (
                        <img src={food.image} alt={food.name} />
                      ) : (
                        <div className="no-image">🍽️</div>
                      )}
                    </div>
                    <div className="food-info">
                      <strong>{food.name}</strong>
                      <small>
                        {food.calories} kcal | {food.protein}g P | {food.carbs}g C | {food.fat}g F
                      </small>
                    </div>
                    <button
                      className="btn-add"
                      onClick={() => handleAddFood(food)}
                    >
                      +
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Floating Nutrition Cards */}
        <div className="floating-cards">
          <div className="card card-1 animate-float" style={{ '--delay': '0s' }}>
            <strong>🍎</strong>
            <span>Iron</span>
            <small>Boost energy</small>
          </div>
          <div className="card card-2 animate-float" style={{ '--delay': '1s' }}>
            <strong>🥕</strong>
            <span>Vitamin A</span>
            <small>Healthy vision</small>
          </div>
          <div className="card card-3 animate-float" style={{ '--delay': '2s' }}>
            <strong>🥛</strong>
            <span>Calcium</span>
            <small>Strong bones</small>
          </div>
          <div className="card card-4 animate-float" style={{ '--delay': '3s' }}>
            <strong>🥑</strong>
            <span>Healthy Fats</span>
            <small>Heart health</small>
          </div>
        </div>
      </main>

      {/* Sign Up Modal */}
      {showSignUp && (
        <div className="modal-overlay" onClick={() => setShowSignUp(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create Your Account</h2>
              <p>Join NutriTrack and start your journey to healthier eating.</p>
            </div>

            {success ? (
              <div className="success-state">
                <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="success-check">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <h3>Welcome to NutriTrack!</h3>
                <p>Your account has been created successfully.</p>
              </div>
            ) : (
              <form onSubmit={handleSignupSubmit} className="signup-form">
                {error && <div className="error">{error}</div>}

                <div className="input-group">
                  <input
                    type="text"
                    name="name"
                    placeholder=" "
                    value={signupData.name}
                    onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                    required
                    className={signupData.name ? 'filled' : ''}
                  />
                  <label>Name</label>
                  <span
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    title="Show password"
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-5.06 5.94"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    )}
                  </span>
                </div>

                <div className="input-group">
                  <input
                    type="email"
                    name="email"
                    placeholder=" "
                    value={signupData.email}
                    onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                    required
                    className={signupData.email ? 'filled' : ''}
                  />
                  <label>Email</label>
                </div>

                <div className="input-group">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder=" "
                    value={signupData.password}
                    onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                    required
                    className={signupData.password ? 'filled' : ''}
                    autoComplete="new-password"
                  />
                  <label>Password</label>
                  <span
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    title="Show password"
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-5.06 5.94"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    )}
                  </span>
                </div>

                <button type="submit" className="btn-submit" disabled={loading}>
                  {loading ? (
                    <span className="loading">
                      <div className="spinner"></div> Creating...
                    </span>
                  ) : (
                    'Create Account'
                  )}
                </button>
              </form>
            )}

            <button
              className="btn-close"
              onClick={() => setShowSignUp(false)}
              disabled={loading}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLogin && (
        <div className="modal-overlay" onClick={() => setShowLogin(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Welcome Back</h2>
              <p>Log in to your NutriTrack account.</p>
            </div>

            {success ? (
              <div className="success-state">
                <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="success-check">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <h3>Logged In!</h3>
                <p>Welcome back to NutriTrack.</p>
              </div>
            ) : (
              <form onSubmit={handleLoginSubmit} className="signup-form">
                {error && <div className="error">{error}</div>}

                <div className="input-group">
                  <input
                    type="email"
                    name="email"
                    placeholder=" "
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                    required
                    className={loginData.email ? 'filled' : ''}
                  />
                  <label>Email</label>
                </div>

                <div className="input-group">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder=" "
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    required
                    className={loginData.password ? 'filled' : ''}
                    autoComplete="current-password"
                  />
                  <label>Password</label>
                  <span
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    title="Show password"
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-5.06 5.94"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    )}
                  </span>
                </div>

                <button type="submit" className="btn-submit" disabled={loading}>
                  {loading ? (
                    <span className="loading">
                      <div className="spinner"></div> Logging in...
                    </span>
                  ) : (
                    'Log In'
                  )}
                </button>
              </form>
            )}

            <button
              className="btn-close"
              onClick={() => setShowLogin(false)}
              disabled={loading}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <footer className="footer">
        <p>Empowering healthier eating for a hunger-free world. 🌍 Aligned with <strong>SDG 2</strong>.</p>
      </footer>
    </>
  );
}

export default App;