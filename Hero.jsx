const HeroSection = () => {
  return (
    <main className="hero container">
      <div className="hero-content">
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p>YOUR FEET DESERVE THE BEST AND WE ARE HERE TO HELP YOU WITH OUR SHOES</p>
        <div className="hero-btn">
          <button>Shop Now</button>
          <button className="secondary-btn">Category</button>
        </div>
        <div className="shopping">
          <p>Also available on</p>
          <div className="brand-icons">
            <img src="/images/amazon.jpg" alt="amazon-logo" height={50} />
            <img src="/images/flipkart.png" alt="flipkart-logo" height={50} />

          </div>
        </div>
      </div>

      <div className="hero-image">
        <img src="/images/shoe.jpg" alt="shoe-image" />
      </div>

    </main>
  );
};
export default HeroSection;