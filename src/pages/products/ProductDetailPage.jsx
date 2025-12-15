import React, { useEffect } from "react";
import { useParams } from "react-router";
import { useState } from "react";
import { Link } from "react-router";
import { IoIosBackspace } from "react-icons/io";
export default function ProductDetailPage() {
  const { id } = useParams();
  let [products, setProduct] = useState({});
  const getProductById = async () => {
  let results = await fetch(
      `https://api.escuelajs.co/api/v1/products/${id}`
    ).then((res) => res.json());

    setProduct(results);
  };
  useEffect(() => {
    getProductById();
  }, []);
  console.log(products);
  return (
    <div>
      <div className="max-w-4xl mx-auto py-10 px-4">
        <Link
          to="/"
          className="inline-block mb-6 text-teal-500 bg-gray-200 px-2 rounded-md py-1 hover:underline text-lg"
        >
      <IoIosBackspace> </IoIosBackspace>   
        </Link>

        <div className="grid md:grid-cols-2 gap-10 bg-white p-6 rounded-xl shadow-md border">
          {/* Image */}
          <img
            className="rounded-xl w-full h-[350px] object-cover"
            src={
              products.images?.[0] ||
              "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop"
            }
            alt={products.title}
          />

          {/* Info */}
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-3">
              {products.title || "Unknown Product"}
            </h1>

            <p className="text-gray-600  mb-4 leading-relaxed">
              {products.description ||
                "No description available for this product."}
            </p>

            <p className="text-2xl font-semibold text-green-600 mb-6">
              {products.price ? `${products.price} $` : "No price"}
            </p>

            <button className="w-full bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-900 transition">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
