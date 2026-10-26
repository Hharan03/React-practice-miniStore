import { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");




  useEffect(() => {

    async function fetchProducts() {
      try {
        const response = await fetch("http://localhost:8001/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        console.log("data:",data);

        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
  
    fetchProducts();
    
    
  }, []);




  if (loading) {
    return (
      <div className="container mt-5">
        <p>Loading products...</p>
      </div>
    );
  }




  if (error) {
    return (
      <div className="container mt-5">
        <p className="text-danger"> Error: {error} </p>
      </div>
    );
  }





  
return (
  <main className="container py-5">
    <div className="text-center mb-5">
        <span className="badge text-bg-primary mb-3"> OUR COLLECTION </span>
        <h1 className="display-5 fw-bold">  Discover Our Products </h1>
        <p className="text-secondary mt-3"> Find something you love from our latest collection. </p>
    </div>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
        {products.map((product) => (
            <div className="col" key={product.id}>
            <div className="card product-card h-100 border-0 shadow-sm">

                <div className="product-image-wrapper">
                    <img src={product.image} className="card-img-top product-image" alt={product.name} loading="lazy"/>
                    <span className="badge text-bg-light product-category">  {product.category} </span>
                </div>

                <div className="card-body d-flex flex-column p-4">
                <h5 className="card-title fw-bold mb-2"> {product.name} </h5>

                <p className="card-text text-secondary small"> {product.description} </p>

                <div className="mt-auto pt-3">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="fs-4 fw-bold text-primary">
                        ₹{product.price.toLocaleString('en-IN')}
                    </span>

                    <span className="text-secondary small">
                        In stock
                    </span>
                    </div>

                    <button
                    type="button"
                    className="btn btn-primary w-100"
                    >
                    View Product
                    </button>
                </div>
                </div>
            </div>
            </div>
        ))}
        </div>
  </main>
);

}

export default Products;
