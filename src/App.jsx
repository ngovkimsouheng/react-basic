import { useEffect, useState } from "react";
import { CardProduct } from "./components/cards/CardProduct";
import Loading from "./components/cards/Loading";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); // <-- FIX HERE

  // const getProducts = async () => {
  //   try {
  //     setLoading(true); // start loading
  //     let res = await fetch("https://api.escuelajs.co/api/v1/products");
  //     let data = await res.json();
  //     setProducts(data);
  //   } catch (error) {
  //     console.error("Error fetching products:", error);
  //   } finally {
  //     setLoading(false); // stop loading
  //   }
  // };
  const getProducts = async () => {
    try {
      setLoading(true); // start loading

      let res = await fetch("https://api.escuelajs.co/api/v1/products");
      let data = await res.json();

      // Only take the first 30 products
      let first30 = data.slice(0, 30);

      setProducts(first30);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false); // stop loading
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <header className="sticky top-0"></header>
      <main className="bg-gray-100 h-fit">
        <div>
 
        </div>
        <section
          className="flex flex-wrap justify-center items-center
          gap-2 py-5  mx-auto px-4"
        >
          {loading ? (
            <Loading />
          ) : (
            products?.map((product) => (
              <section>
                <CardProduct
                  title={product.title}
                  price={product.price}
                  image={product?.images}
                  description={product.description}
                  id={product.id}
                />
              </section>
            ))
          )}
        </section>
      </main>
    </>
  );
}

export default App;
