import React from "react";
import { AiFillHeart } from "react-icons/ai";
import { NavLink } from "react-router";
import { Link } from "react-router";
export function CardProduct({ image, price, title, description, id }) {
  return (
    <div>
      <div className="bg-[#fefefe] max-w-sm p-6 border border-gray-200 rounded-[12px] shadow-xs">
        <Link to={`/products/${id}`}>
          <img
            className="rounded-[12px]"
            src={
              image ||
              "https://t3.ftcdn.net/jpg/04/63/66/70/360_F_463667026_B6L8IGy2cgGYdYOkN8hBE55B1zpcVvDc.jpg"
            }
            alt={title || "Product image"}
          />
        </Link>

        <a href="#">
          <h5 className="mt-6 mb-2 text-2xl line-clamp-1 font-semibold text-heading">
            {title || "Unknown Product"}
          </h5>
        </a>

        <p className="mb-6 text-gray-600 line-clamp-2">
          {description || "No description available for this product."}
        </p>

        <a
          href="#"
          className="items-center text-gray-600 transition-all duration-300 hover:bg-gray-400 bg-gray-100 px-4 py-1 rounded-md border border-gray-300"
        >
          {price ? `${price} $` : "No price"}
        </a>
      </div>
    </div>
  );
}
