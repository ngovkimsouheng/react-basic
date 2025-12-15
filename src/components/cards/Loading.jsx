import React from "react";

export default function Loading() {
  return (
    <div className="h-screen flex items-center justify-center w-screen ">
      <span className="loading self-center loading-spinner text-primary"></span>
    </div>
  );
}
