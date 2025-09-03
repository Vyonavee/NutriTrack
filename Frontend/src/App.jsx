// Frontend/src/App.jsx
import React from 'react';
import './App.css';

function App() {
  return (
    <>
      <header className="header">
        <h1>NutriTrack</h1>
      </header>

      <main className="hero">
        <div className="hero-content">
          <h2 className="animate-fade-in">
            Eat Well. Live Better.
          </h2>
          <p className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
            Track your meals, understand your nutrition, and build healthier habits — one bite at a time.
          </p>
          <div 
            className="buttons animate-fade-in" 
            style={{ animationDelay: '0.6s' }}
          >
            <button 
              className="btn btn-primary" 
              onClick={() => alert('Sign Up coming soon!')}
            >
              Get Started
            </button>
            <button 
              className="btn btn-outline" 
              onClick={() => alert('Log In coming soon!')}
            >
              Log In
            </button>
          </div>
        </div>

        {/* Floating Nutrition Cards (Decorative but meaningful) */}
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

      <footer className="footer">
        <p>Empowering healthier eating for a hunger-free world. 🌍 Aligned with <strong>SDG 2</strong>.</p>
      </footer>
    </>
  );
}

export default App;