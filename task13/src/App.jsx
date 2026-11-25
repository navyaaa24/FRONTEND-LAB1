
import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {
  return (
    <div className="container">

      <h1>Our Products</h1>

      <div className="product-list">

        <ProductCard
          image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
          title="Headphones"
          description="Premium wireless headphones with amazing sound quality."
        />

        <ProductCard
          image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
          title="Smart Watch"
          description="A stylish smartwatch for everyday activities."
        />

        <ProductCard
          image="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
          title="Sports Shoes"
          description="Comfortable sports shoes for daily running."
        />

      </div>
    </div>
  );
}

export default App;